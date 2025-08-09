from flask import jsonify, request
import pandas as pd
from db import borrowers
from . import Dashboard

@Dashboard.route("/dashboard", methods=["POST"]) 
def dashboarddetails():  
    data = list(borrowers.find({}))

    loanamounts = [float(r['LoanAmount']) for r in data if 'LoanAmount' in r and isinstance(r['LoanAmount'], (int, float))]
    totaldefaults = sum(1 for d in data if d.get('PredictedDefault') == 1)
    notdefaults = len(data) - totaldefaults

    boxplotdata = {}
    if loanamounts:
        loanseries = pd.Series(loanamounts)
        iqr = loanseries.quantile(0.75) - loanseries.quantile(0.25)
        lower_bound = loanseries.quantile(0.25) - 1.5 * iqr
        upper_bound = loanseries.quantile(0.75) + 1.5 * iqr
        outliers = loanseries[(loanseries < lower_bound) | (loanseries > upper_bound)].tolist()

        boxplotdata = {
            'min': float(loanseries.min()),
            'fq': float(loanseries.quantile(0.25)),
            'median': float(loanseries.median()),
            'sq': float(loanseries.quantile(0.75)),
            'max': float(loanseries.max()),
            'outliers': outliers
        }

    points = []
    for d in data:
        emi = d.get('EMI')
        default = d.get('DefaultProbability')
        if isinstance(emi, (int, float)) and isinstance(default, (int, float)):
            points.append([float(emi), float(default)])

    return jsonify({
        "loanAmounts": loanamounts,
        "pieChart": {
            "Default": totaldefaults,
            "NonDefault": notdefaults
        },
        "boxPlot": boxplotdata,
        "scatterPoints": points
    }), 200
