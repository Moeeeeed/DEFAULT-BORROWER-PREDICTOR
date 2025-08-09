from . import addborrowers  
from flask import request, jsonify
from db import borrowers as b
import pandas as pd
import pickle
import numpy as np
from db import threshold

model = pickle.load(open("risk_model.pkl", "rb"))
scaler = pickle.load(open("scaler.pkl", "rb"))

credit_map = {"Poor": 0, "Good": 1, "Excellent": 2}
employment_map = {"Salaried": 0, "Self-Employed": 1, "Unemployed": 2, "Contract": 3}

def calculate_emi(loan_amount, interest_annual, months):
    r = (interest_annual / 100) / 12
    emi = (r * loan_amount * (1 + r) ** months) / ((1 + r) ** months - 1)
    return emi

@addborrowers.route('/addborrowers', methods=["POST"])
def add_borrower_route():
    data = request.get_json()
    if not data:
        return jsonify({'msg': 'No data received from frontend'}), 400

    try:
        name = data.get("borrowerName")
        loan_amount = float(data.get("loanAmount"))
        loan_term = int(data.get("loanTerm"))
        monthly_income = float(data.get("monthlyIncome"))
        credit_history = data.get("creditHistory")
        interest_rate = float(data.get("interestRate"))
        employment_status = data.get("employmentStatus")

        credit_score = credit_map.get(credit_history, -1)
        employment_mapped = employment_map.get(employment_status, -1)

        emi = calculate_emi(loan_amount, interest_rate, loan_term)
        income_ratio = monthly_income / emi if emi != 0 else 0

        existing = list(b.find({}, {"LoanAmount": 1, "_id": 0}))
        loan_values = [float(item["LoanAmount"]) for item in existing]
        loan_values.append(loan_amount)

        mean = np.mean(loan_values)
        std = np.std(loan_values)
        z_score = (loan_amount - mean) / std if std != 0 else 0

        X = pd.DataFrame([{
            "z_score": z_score,
            "income_ratio": income_ratio,
            "employment_mapped": employment_mapped
        }])
        doc = threshold.find_one({})
        thresval = float(doc["threshold"])
        X_scaled = scaler.transform(X)
        default_prob = float(np.round(model.predict_proba(X_scaled)[0][1], 4))
        predicted_default = 1 if default_prob >= thresval else 0

        record = {
            "Name": name,
            "LoanAmount": loan_amount,
            "LoanTerm": loan_term,
            "MonthlyIncome": monthly_income,
            "InterestRate": interest_rate,
            "EmploymentStatus": employment_status,
            "CreditHistory": credit_history,
            "credit_score": credit_score,
            "employment_mapped": employment_mapped,
            "EMI": round(emi, 2),
            "income_ratio": round(income_ratio, 3),
            "z_score": round(z_score, 3),
            "DefaultProbability": default_prob,
            "PredictedDefault": predicted_default
        }

        result = b.insert_one(record)
        record["_id"] = str(result.inserted_id)  

        return jsonify({"msg": "Borrower added", "data": record}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
