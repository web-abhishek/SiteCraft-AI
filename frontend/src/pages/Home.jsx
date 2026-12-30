import * as motion from "motion/react-client";
import LoginModal from "../components/LoginModal";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Coins } from "lucide-react";
import axios from "axios"
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const [openModal, setOpenModal] = useState(false);
  const [openProfile, setOpenProfile] = useState(false)
  const userData = useSelector((store) => store.user.userData);
  // console.log(userData);

  const dispatch = useDispatch();

  const navigate = useNavigate();
  
  const handleLogout = async ()=>{
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {withCredentials: true})
      dispatch(setUserData(null))
    } catch (error) {
      console.log(error)
    }
  }

  const highlights = [
    {
      title: "AI Generated Videos",
      description: "Create stunning videos with AI in seconds.",
    },
    {
      title: "AI Generated Images",
      description: "Generate high-quality images with AI.",
    },
    {
      title: "AI Generated Websites",
      description: "Build modern, responsive websites with AI.",
    },
  ];

  

  return (
    <div className="relative min-h-screen bg-[#040404] text-white overflow-hidden">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>SiteCraft AI</div>
          <div className="flex items-center gap-5">
            <div className="hidden md:inline text-sm text-zinc-400 hover:text-white cursor-pointer">
              Pricing
            </div>
            {userData && (
              <button
                className="hidden md:flex gap-2 px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-sm cursor-pointer"
                onClick={() => setOpenModal(true)}
              >
                <Coins></Coins> 
                {userData.credits} 
                Credits Left
              </button>
            )}
            {!userData ? (
              <button
                className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-sm cursor-pointer"
                onClick={() => setOpenModal(true)}
              >
                Get Started
              </button>
            ) : (
              <div>
                <img
                  src={
                    userData.avatar ||
                    `https://ui-avatars.com/api/?name=${userData.name}`
                  }
                  className="border border-blue-800 rounded-full w-12 h-12 cursor-pointer"
                  onClick={()=>setOpenProfile(!openProfile)}
                />    
                {openProfile && 
                <div className="absolute top-15 right-2 shadow-lg p-4 rounded-2xl ">
                  <p className="text-sm p-2 border-b border-gray-800 text-gray-400 cursor-pointer">
                    {userData.name}
                    <br></br>
                    {userData.email}
                  </p>
                  <div className="md:hidden flex gap-2 text-sm p-2 border-b border-gray-800 text-gray-400 cursor-pointer">
                    <Coins></Coins>
                    {userData.credits} 
                     Credits Left
                  </div>
                  <p className="text-sm p-2 border-b border-gray-800 text-gray-400 cursor-pointer" onClick={()=>navigate("/dashboard")}>Dashboard</p>
                  <p className="text-sm p-2 border-b border-gray-800 text-gray-400 cursor-pointer" onClick={handleLogout}>Logout</p>
                </div>
                }
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <section className="pt-44 pb-32 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Build Stunning Websites<br></br>
          <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            With AI
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 max-w-2xl mx-auto text-zinc-400 text-lg"
        >
          Describe your idea and let AI generate a modern, responsive,
          production-ready website.
        </motion.p>
        <button
          className="px-10 py-4 rounded-xl bg-white text-black font-semibold hover:scale-105 transition mt-10 cursor-pointer"
          onClick={()=>navigate("/dashboard")}
        >
          {userData ? "Go to Dashboard" : "Get Started"}
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {highlights.map((topics, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-8"
            >
              <h1 className="text-xl font-semibold mb-3">{topics?.title}</h1>
              <p className="text-sm text-zinc-400">{topics?.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer>
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} SiteCraft AI</p>
        </div>
      </footer>

      {openModal && (
        <LoginModal openmod={openModal} onClose={() => setOpenModal(false)} />
      )}
    </div>
  );
};

export default Home;
