import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "@/components/Footer";
import Props from "@/components/props";

export default function Page() {
  return (
    <>
      <Navbar />
      <h1>My First Next Project</h1>
      <Props />
      <Footer />

    </>
  );
}

