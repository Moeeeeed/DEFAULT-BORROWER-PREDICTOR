from flask import request, jsonify
from . import borrowers_BP
from db import borrowers  

@borrowers_BP.route("/borrowers", methods=["GET"])
def get_username():
    username = request.args.get("name")

    if not username:
        return jsonify({"msg": "No borrower name provided"}), 400

    data = borrowers.find_one({"Name": username})

    if not data:
        return jsonify({"msg": "Borrower not found in DB"}), 404

   
    data["_id"] = str(data["_id"])

    return jsonify(data)  
