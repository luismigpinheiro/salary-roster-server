{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\froman\fcharset0 Times-Roman;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 export default async function handler(req, res) \{\
  try \{\
    if (req.method !== "POST") \{\
      return res.status(405).json(\{ error: "M\'e9todo n\'e3o permitido" \});\
    \}\
\
    const \{ fileBase64 \} = req.body;\
\
    if (!fileBase64) \{\
      return res.status(400).json(\{ error: "Sem fileBase64" \});\
    \}\
\
    // Chamada ao Apps Script\
    const response = await fetch(\
      "https://script.google.com/macros/s/AKfycbyFLOYLpIhyA7cwtC9U2eWW0eeWHAHvxkRMIymPmatLjPrdGp0G5OMcLq9a5TzZpri8JA/exec",\
      \{\
        method: "POST",\
        headers: \{ "Content-Type": "application/json" \},\
        body: JSON.stringify(\{ fileBase64 \})\
      \}\
    );\
\
    const result = await response.json();\
\
    // Devolve para o Base44 com CORS\
    res.setHeader("Access-Control-Allow-Origin", "*");\
    res.status(200).json(result);\
\
  \} catch (err) \{\
    console.error(err);\
    res.status(500).json(\{ error: err.message \});\
  \}\
\}\
}