# Software Risk Lantern

Build a complete, modern SaaS web application called "DefectAI – Software Defect Prediction Platform".

Purpose:
An AI-powered platform that predicts defective software modules using machine learning and explains predictions using SHAP.

Design:
- Premium dark navy and black interface.
- Green accent colors inspired by modern AI dashboards.
- Responsive desktop and mobile design.
- Professional software engineering analytics dashboard.

Create these pages:

1. Dashboard:
   - Total analyzed modules
   - Defective modules
   - Non-defective modules
   - High-risk modules
   - Defect distribution charts
   - Recent prediction history

2. Dataset Upload:
   - Drag-and-drop CSV upload.
   - Support NASA/PROMISE CM1 and JM1 datasets.
   - Display uploaded file information.
   - Show dataset preview.
   - Validate columns and missing values.

3. Defect Prediction:
   - Select an available ML model.
   - Predict button.
   - Display defective/non-defective predictions.
   - Show risk categories: High, Medium, Low.
   - Display prediction confidence only when supported by the model.

4. Explainability:
   - SHAP feature importance chart.
   - Explain why a module was predicted as defective.
   - Display the most influential software metrics.

5. Model Evaluation:
   - Accuracy, precision, recall and F1-score.
   - Confusion matrix.
   - Model comparison charts.
   - Never invent performance values.

6. Reports:
   - Download prediction results as CSV.
   - Create a PDF summary.

7. Settings:
   - Model information.
   - Dataset information.
   - Application details.

Technical requirements:
- Use React, TypeScript and Tailwind CSS.
- Create reusable components.
- Use realistic sample data only for clearly labelled preview/demo mode.
- Keep the application ready to connect to a Python FastAPI backend.
- Make every navigation item and button functional.
- Do not pretend that sample predictions are real ML predictions.

Build the entire frontend, not just a landing page.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://software-risk-lantern.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f465dc98-d0cc-4a9b-b9a2-4863f30865b1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
