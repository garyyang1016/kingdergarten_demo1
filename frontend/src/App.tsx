import Header from "./components/layout/Header";
import Hero from "./components/layout/Hero";
import TeachingPhilosophy from "./components/sections/TeachingPhilosophy";
import CourseIntroduction from "./components/sections/CourseIntroduction";
import FutureDevelopment from "./components/sections/FutureDevelopment";
import TeacherShowcase from "./components/sections/TeacherShowcase";
import VisitBooking from "./components/booking/VisitBooking";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TeachingPhilosophy />
        <CourseIntroduction />
        <FutureDevelopment />
        <TeacherShowcase />
        <VisitBooking />
      </main>
      <Footer />
    </>
  );
}
