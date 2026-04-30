python3 -m venv venv

source venv/bin/activate

pip install fastapi uvicorn scikit-learn

uvicorn app.main:app --reload



