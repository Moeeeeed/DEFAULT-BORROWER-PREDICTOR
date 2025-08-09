export default function LoanMathExplained() {
  return (
    <div className="bg-white text-gray-800 p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-green-700 mb-6">
        Loan Risk Model – Math Explained
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2"> EMI Calculation</h2>
        <p className="mb-2">
          We use the <strong>Equated Monthly Installment (EMI)</strong> formula to
          determine how much a borrower must pay each month:
        </p>
        <pre className="bg-green-200 p-4 rounded text-sm overflow-auto">
{`EMI = [P × r × (1 + r)^n] / [(1 + r)^n – 1]

Where:
P = Loan Amount
r = Monthly Interest Rate (Annual Rate ÷ 12 ÷ 100)
n = Loan Term in Months`}
        </pre>
        <p>
          This formula comes from <em>compound interest mathematics</em>, ensuring
          both interest and principal are paid off evenly over time.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2"> Feature Engineering</h2>
        <ul className="list-disc list-inside">
          <li>
            <strong>Employment Mapping:</strong> Convert job status into numbers
            (Salaried → 0, Self-Employed → 1, Unemployed → 2).
          </li>
          <li>
            <strong>Income Ratio:</strong> Monthly Income ÷ EMI (measures loan
            affordability).
          </li>
          <li>
            <strong>Z-Score:</strong> Standard statistical method to compare loan
            amount to the average:
            <pre className="bg-green-200 p-2 rounded inline-block">
              z = (x – mean) ÷ standard deviation
            </pre>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2"> Logistic Regression</h2>
        <p>
          Logistic regression predicts the <strong>probability</strong> of default
          using this formula:
        </p>
        <pre className="bg-green-200 p-4 rounded text-sm overflow-auto">
{`z = w0 + w1·x1 + w2·x2 + w3·x3
Probability = 1 / (1 + e^(-z))`}
        </pre>
        <p>
          This uses the <strong>Sigmoid Function</strong> to convert any number into
          a value between 0 and 1. If the probability is above a set threshold,
          the borrower is predicted to default.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2"> Scaling Features</h2>
        <p>
          We use <strong>StandardScaler</strong> to normalize all features so they
          have a mean of 0 and a standard deviation of 1:
        </p>
        <pre className="bg-green-200 p-4 rounded text-sm overflow-auto">
          x' = (x – mean) ÷ standard deviation
        </pre>
        <p>
          This ensures that features with large values don’t dominate the model.
        </p>
      </section>
    </div>
  );
}
