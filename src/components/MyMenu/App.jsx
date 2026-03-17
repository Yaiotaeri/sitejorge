import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router-dom'

export default function MyMenu() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-[5rem] bg-[#1a1a1a] flex items-center justify-between px-6 shadow-md">
      
      <img 
        src={logo} 
        alt="logo" 
        className="w-28 cursor-pointer"
        onClick={() => navigate("/")}
      />

      <div className="flex gap-6">
        <span 
          onClick={() => navigate("/")} 
          className="text-white font-medium cursor-pointer hover:text-[#ff4d4d] transition"
        >
          Início
        </span>

        <span className="text-white font-medium cursor-pointer hover:text-[#ff4d4d] transition">
          Nossa História
        </span>

        <span 
          onClick={() => navigate("/products")} 
          className="text-white font-medium cursor-pointer hover:text-[#ff4d4d] transition"
        >
          Produtos
        </span>
      </div>
    </div>
  )
}