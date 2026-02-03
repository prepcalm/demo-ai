import requests

def assess_symptoms(symptoms):
    url = "http://127.0.0.1:5000/assess"
    payload = {"symptoms": symptoms}
    response = requests.post(url, json=payload)
    return response.json()

if __name__ == "__main__":
    user_input = input("Describe your symptoms: ")
    result = assess_symptoms(user_input)
    print(f"Risk Level: {result['risk_level']}")
    print(f"Guidance: {result['response']}")
