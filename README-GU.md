# Smart Answer AI — શરૂઆત કરવાની રીત

આ પ્રોજેક્ટમાં Google જેવી દેખાતી સર્ચ બાર અને AI જવાબ આપતું નાનું વેબસાઇટ સ્ટાર્ટર છે.

## શું જરૂરી છે?
- Node.js ઇન્સ્ટોલ કરેલું કમ્પ્યુટર
- OpenAI API key (આ વેબસાઇટના સર્વર પર જ રાખવી; HTML/બ્રાઉઝરમાં ક્યારેય ન મૂકવી)

## ચલાવવાની રીત
1. ZIP extract કરો અને આ ફોલ્ડરમાં terminal/command prompt ખોલો.
2. `npm install` ચલાવો.
3. API key પર્યાવરણમાં સેટ કરો:
   - macOS/Linux: `export OPENAI_API_KEY="તમારી_API_KEY"`
   - Windows PowerShell: `$env:OPENAI_API_KEY="તમારી_API_KEY"`
4. `npm start` ચલાવો.
5. બ્રાઉઝરમાં `http://localhost:3000` ખોલો.

## ઓનલાઇન મૂકવા માટે
Render, Railway અથવા બીજા Node.js hosting પર આ ફોલ્ડર deploy કરો. Hosting ના Environment Variables માં `OPENAI_API_KEY` સેટ કરો. API key જાહેર ન કરો.

## નોંધ
- આ starter હાલ ટેક્સ્ટ પ્રશ્નો માટે છે; ફોટો અપલોડ અને Google Search citations ઉમેરવાના બાકી છે.
- API ઉપયોગ માટે ખર્ચ થઈ શકે છે અને provider account/API access જરૂરી છે.
- AI જવાબ હંમેશા સાચો હોય તેની ખાતરી નથી; મહત્વની માહિતી ચકાસવી.
