import axios from "axios"

export const getRandomWord = async (): Promise<string> => {
  const res = await axios.get(
    "https://random-word-api.herokuapp.com/word?number=1&lang=es&diff=3"
  )

  return res.data[0]
}