import pandas as pd
from db import borrowers 
import pickle
import numpy as np
from db import threshold

def calcuulateEMI(loanamount, intrestannual, month):
    intrest = (intrestannual / 100) / 12
    emi = (intrest * loanamount * (1 + intrest) ** month) / ((1 + intrest) ** month - 1)
    return emi


def process_borrowers_csv():
    model=pickle.load(open("risk_model.pkl","rb"))
    scaler=pickle.load(open("scaler.pkl","rb"))   
    csv_path = "uploads/Users.csv"
    
    df = pd.read_csv(csv_path)

    credit_map = {"Poor": 0, "Good": 1, "Excellent": 2}
    employment_map = {"Salaried": 0, "Self-Employed": 1, "Unemployed": 2, "Contract": 3}
    df["credit_score"] = df["CreditHistory"].map(credit_map)
    df["employment_mapped"] = df["EmploymentStatus"].map(employment_map)

    
    df["EMI"] = df.apply(lambda row: calcuulateEMI(row["LoanAmount"], row["InterestRate"], row["LoanTerm"]), axis=1)
    df["income_ratio"] = df["MonthlyIncome"] / df["EMI"]

    df["z_score"] = (df["LoanAmount"] - df["LoanAmount"].mean()) / df["LoanAmount"].std()
        
    X = df[["z_score", "income_ratio", "employment_mapped"]]
    X = X.dropna()

    X_scaled = scaler.transform(X)

    all_probs = model.predict_proba(X_scaled)[:, 1] 
    doc = threshold.find_one({})
    thresval = float(doc["threshold"])
    df["DefaultProbability"] = np.round(all_probs, 4)
     
    df["PredictedDefault"] = (df["DefaultProbability"] >= thresval).astype(int)

    datainjson = df.to_dict(orient="records")
    
    borrowers.delete_many({})
    borrowers.insert_many(datainjson)
