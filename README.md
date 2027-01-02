Kebab-Gatsu — Multi-Branch POS & Recipe-Based Inventory System

A multi-branch Point of Sale (POS) and anti-leakage automated inventory control system built to support the operations of 35+ Kebab Gatsu outlets. Architected, deployed, and rolled out with hands-on staff onboarding within 1 week to eliminate cash discrepancies and inventory manipulation on the ground.
🔗 Live Demo: https://kebab-gatsoe.vercel.app

Demo Credentials

Use the test account below to try out the POS cashier and automated stock synchronization features:
• Email: admin@gmail.co (ends with .co, not .com)
• Password: admin123
Quick Testing Flow:
1. Log in using the credentials above.
2. Select any kebab menu item to record a customer order.
3. Open the Stock menu to see raw ingredients automatically deducted based on the product recipe.

Problem Solved

In F&B operations with dozens of outlets, manual transaction recording and stock tracking often lead to cash leaks, raw material discrepancies, and delayed visibility for business owners. This system locks access per branch and automates raw ingredient deduction based on exact recipe measurements every time a sale occurs.

Key Features

• Branch-Level Access Isolation & Security: Authentication and PostgreSQL Row Level Security (RLS) to strictly isolate transaction and inventory data across 35+ outlets, preventing unauthorized access or data tampering.
• Automated Recipe-Based Stock Deduction: Automatically calculates and deducts raw ingredients according to product recipes upon every transaction, ensuring database records match physical stock on site.
• Real-Time Cash Flow & Inventory Monitoring: Powered by WebSockets so business owners can monitor live sales summaries and stock movements across all branches without manual audits.
• Fast & Intuitive Cashier UI: Designed with a clean, distraction-free interface to speed up order entry and minimize human error during peak hours.
• End-to-End Field Rollout & User Adoption: Delivered alongside direct staff training and onboarding across outlets to ensure smooth day-to-day adoption by non-technical crew members.

Tech Stack

• Frontend: React.js, TypeScript, Vite, Tailwind CSS
• Backend & Database: Supabase (PostgreSQL / SQL)
• Security & Real-Time Sync: Row Level Security (RLS), WebSockets, REST API
• Tools & Workflow: Git, GitHub, ESLint, NPM

System Workflow

1. Cashier staff log in using an isolated account assigned strictly to their specific branch.
2. Orders are entered through the fast-response POS interface.
3. The system processes the sale and automatically deducts the branch's raw ingredient stock based on the sold item's recipe.
4. Updated cash flow and remaining stock levels sync in real time to the owner's monitoring dashboard.

Local Installation

1. Clone this repository:
bash
git clone https://github.com/Aristiawan123/Kebab-Gatsu.git
cd Kebab-Gatsu
Use code with caution.
2. Install dependencies:
bash
npm install
Use code with caution.
3. Create a .env file in the project root directory and configure your Supabase credentials:
env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
Use code with caution.
4. Run the development server:
bash
npm run dev
Use code with caution.
5. Build for production:
bash
npm run build
Use code with caution.
