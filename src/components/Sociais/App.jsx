import insta from '../../assets/insta.png'
import wtszp from '../../assets/wtszp.png'

export default function Sociais() {
  return (
    <div className="w-full bg-[#111] py-6 mt-10">
      
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-4">
        
        <p className="text-gray-400 text-sm">
          © 2026 Via Specialty Coffee
        </p>

        <div className="flex gap-4">
          <img 
            src={insta} 
            className="w-10 cursor-pointer hover:scale-110 transition"
          />

          <img 
            src={wtszp} 
            className="w-9 h-9 cursor-pointer hover:scale-110 transition"
          />
        </div>

      </div>
    </div>
  )
}