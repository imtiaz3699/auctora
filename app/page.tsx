'use client'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CurrentAuctions from "@/components/CurrentAuctions";
import WhyChooseUs from "@/components/WhyChooseUs";
import SellWithUs from "@/components/SellWithUs";
import Footer from "@/components/Footer";
import { logout, logoutUser } from '@/lib/redux/auth/authSlice';
export default function LandingPage() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  console.log(auth,'fasdlfkjhasdlkfjh')
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      dispatch(logout());
    }
  };
  return (
    <>
      <Navbar user={auth.user} logout = {handleLogout} />
      <HeroSection />
      <CurrentAuctions />
      <WhyChooseUs />
      <SellWithUs />
      <Footer />
    </>
  );
}
