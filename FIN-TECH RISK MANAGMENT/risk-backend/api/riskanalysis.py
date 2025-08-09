from flask import request,jsonify
from .import Riskanalysis
from db import borrowers
from db import threshold

@Riskanalysis.route('/Riskanalysis',methods={"GET"})
def riskanalysis():
  if request.method=='GET': 
     doc = threshold.find_one({})
     thresval = float(doc["threshold"])
     usersdefault = list(borrowers.find({"DefaultProbability": {"$lt":(thresval)}}))
     usernotdefault=list(borrowers.find({"DefaultProbability":{"$gte":(thresval)}}))
     for user in usersdefault:
        user["_id"] = str(user["_id"])
     for user in usernotdefault:
        user["_id"] = str(user["_id"])  
     return jsonify({
      'userdef':usersdefault,
      'userndef':usernotdefault
     }), 200