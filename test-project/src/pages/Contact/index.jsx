import styles from './index.module.css'
import { useState } from 'react'

const Contact = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [nameError, setNameError] = useState("")
  const [emailError, setEmailError] = useState("")
  const [messageError, setMessageError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setNameError("")
    setEmailError("")
    setMessageError("")
    let isValid = true
    const emailPattern = /^\S+@\S+\.\S+$/
    if (name === "") {
      setNameError("お名前は必須です。")
      isValid = false
    } else if (name.length > 30) {
      setNameError("お名前は30文字以内で入力してください。")
      isValid = false
    }
    if (email === "") {
      setEmailError("メールアドレスは必須です。")
      isValid = false
    } else if (!emailPattern.test(email)) {
      setEmailError("メールアドレスの形式が正しくありません。")
      isValid = false
    }
    if (message === "") {
      setMessageError("本文は必須です。")
      isValid = false
    } else if (message.length > 500) {
      setMessageError("本文は500文字以内で入力してください。")
      isValid = false
    }
    if (!isValid) return
    setIsSubmitting(true)
    await fetch("https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    })
    alert("送信しました")
    setName("")
    setEmail("")
    setMessage("")
    setIsSubmitting(false)
  }
  return (
    <div className={styles.container} >
      <h1 className={styles.heading}>問合わせフォーム</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <label htmlFor="name">お名前</label>
          <div className={styles.field}>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} disabled={isSubmitting} />
            <p className={styles.error} >{nameError}</p>
          </div>
        </div>
        <div className={styles.row}>
          <label htmlFor="email">メールアドレス</label>
          <div className={styles.field}>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isSubmitting} />
            <p className={styles.error} >{emailError}</p>
          </div>
        </div>
        <div className={styles.row}>
          <label htmlFor="message">本文</label>
          <div className={styles.field}>
            <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} disabled={isSubmitting} rows={8}/>
            <p className={styles.error} >{messageError}</p>
          </div>
        </div>
        <div className={styles.buttonRow}>
          <button type="submit" disabled={isSubmitting} className={styles.submitButton}>送信</button>
          <button type="button" disabled={isSubmitting} onClick={() => { setName(""); setEmail(""); setMessage("") }} className={styles.clearButton}>クリア</button>
        </div>
      </form>
    </div>
  )
}

export default Contact
