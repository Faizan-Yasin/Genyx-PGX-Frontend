import Navbar from "../../components/Navbar"

import SignInLeftSection from "./SignInLeftSection"
import SignInRightSection from "./SignInRightSection"

export default function SignIn() {
  

  return (
    <div className="min-h-screen bg-[#F4F8F8]">
      <Navbar />

      <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl items-center justify-center px-5 py-12 lg:px-8">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-[0_15px_60px_rgba(11,37,53,0.08)] lg:grid-cols-2">

          <SignInLeftSection />

          <SignInRightSection />
          
        </div>
      </main>
    </div>
  )
}