import pandas as pd 
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
import pickle

def calcuulateEMI(loanamount, intrestannual, month):
    intrest = (intrestannual / 100) / 12
    emi = (intrest * loanamount * (1 + intrest) ** month) / ((1 + intrest) ** month - 1)
    return emi

dataFrame = pd.read_csv("ml/borrowers.csv")

for i in dataFrame.columns:
    if dataFrame[i].dtype in ['float64', 'int64']:
        dataFrame[i] = dataFrame[i].fillna(dataFrame[i].median())
    elif dataFrame[i].dtype == 'object' and i != 'Name':
        dataFrame[i] = dataFrame[i].fillna(dataFrame[i].mode()[0])
    elif i == 'Name':
        dataFrame.dropna(subset=['Name'], inplace=True)

dataFrame["MonthlyIncome"] = pd.to_numeric(dataFrame["MonthlyIncome"], errors="coerce")
dataFrame["LoanAmount"] = pd.to_numeric(dataFrame["LoanAmount"], errors="coerce")
dataFrame["LoanTerm"] = pd.to_numeric(dataFrame["LoanTerm"], errors="coerce")
dataFrame["InterestRate"] = pd.to_numeric(dataFrame["InterestRate"], errors="coerce")
dataFrame["Default"] = pd.to_numeric(dataFrame["Default"], errors="coerce")

mappingOfEmployment = {
    "Salaried": 0,
    "Self-Employed": 1,
    "Unemployed": 2,
}
dataFrame['employment_mapped'] = dataFrame['EmploymentStatus'].map(mappingOfEmployment)

dataFrame["EMI"] = dataFrame.apply(lambda row: calcuulateEMI(row["LoanAmount"], row["InterestRate"], row["LoanTerm"]), axis=1)
dataFrame["income_ratio"] = dataFrame["MonthlyIncome"] / dataFrame["EMI"]

loan_mean = dataFrame["LoanAmount"].mean()
loan_std = dataFrame["LoanAmount"].std()
dataFrame["z_score"] = (dataFrame["LoanAmount"] - loan_mean) / loan_std

dataFrame.dropna(inplace=True)

X = dataFrame[["z_score", "income_ratio", "employment_mapped"]]
y = dataFrame["Default"]

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

model = LogisticRegression()
model.fit(X_train, y_train)

with open("ml/risk_model.pkl", "wb") as model_file:
    pickle.dump(model, model_file)

with open("ml/scaler.pkl", "wb") as scaler_file:
    pickle.dump(scaler, scaler_file)


