// const openRouterUrl = "https://openrouter.ai/api/v1/responses"

// const model = "deepseek/deepseek-chat-v3.1"

// const generateResponse = async (prompt)=>{
//     const response = await fetch(openRouterUrl, {
//   method: 'POST',
//   headers: {
//     Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//     'Content-Type': 'application/json',
//   },
//   body: JSON.stringify({
//     model: model,
//     message: [
//         {role:"system",content: "you must return ONLY valid raw JSON."},
//         {role: 'user', content: prompt},
//     ],
//     temperature: 0.2
//   }),
// });

// if(!response.ok){
//     const err = await response.text()
//     throw new Error(err)
// }

// const data = await response.json();
// return data
// // console.log(JSON.stringify(data, null, 2));
// }

// module.exports = generateResponse;




const openRouterUrl =
  "https://openrouter.ai/api/v1/chat/completions";

const model = "deepseek/deepseek-chat-v3.1";

const generateResponse = async (prompt) => {
  try {
    const response = await fetch(openRouterUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: "system",
            content: "You must return ONLY valid raw JSON.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
        max_tokens: 12000,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err);
    }

    const data = await response.json();

    return data.choices[0].message.content;

  } catch (error) {
    console.error("OpenRouter Error:", error.message);
    throw error;
  }
};

module.exports = generateResponse;
