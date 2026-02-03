from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/assess', methods=['POST'])
def assess():
    data = request.get_json()
    symptoms = data.get('symptoms', '').lower()
    # Enhanced logic for demonstration
    if 'fever' in symptoms or 'cough' in symptoms:
        risk_level = 'Medium'
        precaution = 'Monitor your temperature, stay hydrated, and rest. If symptoms worsen, consult a doctor.'
        questions = [
            'How long have you had these symptoms?',
            'Do you have any other symptoms like headache or sore throat?',
            'Have you been in contact with anyone who is sick?'
        ]
    elif 'chest pain' in symptoms or 'shortness of breath' in symptoms:
        risk_level = 'High'
        precaution = 'Seek immediate medical attention. These symptoms may indicate a serious condition.'
        questions = [
            'Is the chest pain constant or does it come and go?',
            'Do you have a history of heart or lung problems?',
            'Are you experiencing dizziness or sweating?'
        ]
    else:
        risk_level = 'Low'
        precaution = 'Your symptoms do not appear serious, but if you are concerned, consult a healthcare provider.'
        questions = [
            'Have you experienced these symptoms before?',
            'Are you taking any medications?',
            'Do you have any allergies?'
        ]
    response = f"Risk Level: {risk_level}\nPrecaution: {precaution}\nQuestions: " + " ".join(questions)
    return jsonify({'risk_level': risk_level, 'precaution': precaution, 'questions': questions, 'response': response})

if __name__ == '__main__':
    app.run(debug=True)
