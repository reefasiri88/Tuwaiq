import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import logo from "../assets/logo.png";

// Firebase
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [userData, setUserData] = useState(null); // بيانات المستخدم
  const [menuOpen, setMenuOpen] = useState(false); // القائمة المنسدلة
  const navigate = useNavigate();

  // تأثير السحب للنافبار
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // التحقق من المستخدم الحالي + جلب بياناته
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setUserData(snap.data());
        }
      } else {
        setUserData(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // تسجيل خروج
  const handleLogout = async () => {
    await signOut(auth);
    setUserData(null);
    navigate("/login");
  };
  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src={logo} alt="عين طويق" />
          <h3>
            عين <span>طويق</span>
          </h3>
        </div>

        <nav className="navbar-links">
          <Link to="/">الرئيسية</Link>
          <Link to="/integration">تكامل</Link>
          <Link to="/about">حول عين طويق</Link>
          <Link to="/submitidea">تسجيل الفكرة</Link>
          <Link to="/growthmirror">مرآة النمو</Link>
          <Link to="/InstitutionalImpact">الأثر المؤسسي</Link>
          <Link to="/chatbot">chatbot</Link>
        </nav>

        {/* ▼ هنا لو المستخدم مو مسجل دخول */}
        {!userData && (
          <Link to="/login" className="login-btn">
            تسجيل دخول
          </Link>
        )}

        {/* ▼ هنا لو المستخدم مسجّل دخول */}
        {userData && (
          <div className="user-menu">
            <div
              className="user-avatar"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {userData.name?.charAt(0) || "م"}
            </div>

            <div className="user-name" onClick={() => setMenuOpen(!menuOpen)}>
              {userData.name}
            </div>

            {menuOpen && (
              <div className="dropdown-menu">
                <p className="dropdown-item">
                  <strong>{userData.name}</strong>
                  <br />
                  <small>{userData.email}</small>
                </p>
                <hr />
                <button className="dropdown-item logout" onClick={handleLogout}>
                  تسجيل خروج
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
