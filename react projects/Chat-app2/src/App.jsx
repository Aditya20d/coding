import "./App.css";

import ChatWindow from './components/chat/ChatWindow';
import SideBar from './components/sidebar/SideBar';
import { ChatProvider } from './context/ChatProvider';

function App() {
  return (
    <main className="bg-mesh min-h-screen w-screen flex justify-center items-center p-4 sm:p-8">
      <div className="bg-[#111928]/75 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] w-full max-w-6xl h-[90vh] rounded-3xl overflow-hidden flex flex-col md:flex-row transition-all duration-300">
        <ChatProvider>
          <SideBar />
          <ChatWindow />
        </ChatProvider>
      </div>
    </main>
  )
}

export default App
