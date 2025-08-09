from flask import request, jsonify
from . import Admin 
from db import threshold, borrowers
from flask_cors import cross_origin

@Admin.route("/threshold", methods=["POST", "OPTIONS"])
@cross_origin()
def manage_threshold():
    if request.method == "OPTIONS":
        return jsonify({'msg': 'CORS preflight OK'}), 200

    if request.method == "POST":
        data = request.get_json()
        value = float(data.get("threshold"))

        if value < 0.0 or value > 1.0:
            return jsonify({'msg': 'Threshold must be between 0.0 and 1.0'}), 400
        
        threshold.delete_many({})
        threshold.insert_one({'threshold': value})  
        return jsonify({'msg': 'Threshold set successfully'}), 200

@Admin.route("/remove-borrower", methods=["DELETE", "OPTIONS"])
@cross_origin()
def delete_borrower():
    if request.method == "OPTIONS":
        return jsonify({'msg': 'CORS preflight OK'}), 200
        
    if request.method == "DELETE":
        try:
            data = request.get_json()
            username = data.get("username")
            
            if not username:
                return jsonify({'error': 'Username is required'}), 400
                
            borrower = borrowers.find_one({'Name': username})
            
            if not borrower:
                return jsonify({'error': 'Borrower not found'}), 404
                
            borrowers.delete_one({'Name': username})
            return jsonify({'msg': f'Borrower {username} deleted successfully'}), 200
            
        except Exception as e:
            return jsonify({'error': str(e)}), 500