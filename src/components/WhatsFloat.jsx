export default function WhatsFloat() {

  const numero = "5599999999999"

  const mensagem = encodeURIComponent(
    "Olá! Vim pelo site e quero saber mais sobre os cafés ☕"
  )

  const link = `https://wa.me/${numero}?text=${mensagem}`

  return (
    <a 
      href={link}
      target="_blank"
      className="fixed bottom-5 right-5 bg-[#25D366] 
      w-14 h-14 flex items-center justify-center 
      rounded-full shadow-lg hover:scale-110 transition"
    >
      <span className="text-white text-2xl">💬</span>
    </a>
  )
}