'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Target, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'linear-gradient(to bottom right, #0f172a, #1e293b)', color: '#f8fafc', overflowX: 'hidden' }}>
      
      {/* Navbar Minimalist */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ padding: '1.5rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, #38bdf8, #10b981)', borderRadius: '8px' }}></div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '800', tracking: '-1px', background: '-webkit-linear-gradient(#f8fafc, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FinAI</h1>
        </div>
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/login" style={{ textDecoration: 'none', color: '#cbd5e1', fontWeight: '500', transition: 'color 0.2s', fontSize: '1rem' }} onMouseOver={(e)=>e.target.style.color='#f8fafc'} onMouseOut={(e)=>e.target.style.color='#cbd5e1'}>Log In</Link>
          <Link href="/register" style={{ padding: '0.6rem 1.5rem', background: '#38bdf8', color: '#0f172a', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Get Started <ArrowRight size={16} />
          </Link>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative' }}>
        
        {/* Abstract Background Glows */}
        <div style={{ position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', background: '#38bdf8', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.15, zIndex: 0 }}></div>
        <div style={{ position: 'absolute', top: '30%', right: '20%', width: '400px', height: '400px', background: '#10b981', borderRadius: '50%', filter: 'blur(120px)', opacity: 0.1, zIndex: 0 }}></div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          style={{ position: 'relative', zIndex: 10, paddingTop: '7rem', paddingBottom: '5rem', maxWidth: '900px', paddingLeft: '1rem', paddingRight: '1rem' }}
        >
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
             <span style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.875rem', color: '#38bdf8', fontWeight: '600', letterSpacing: '0.05em' }}>
               ✨ THE FUTURE OF PERSONAL FINANCE
             </span>
          </motion.div>
          <motion.h2 variants={itemVariants} style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: '1.05', marginBottom: '1.5rem', background: '-webkit-linear-gradient(#ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
            Your Money, Powered <br/> By Artificial Intelligence.
          </motion.h2>
          <motion.p variants={itemVariants} style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '650px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}>
            FinAI automatically categorizes your expenses, predicts future trends, and acts as a personal financial advisor in your pocket. Join thousands taking control of their wealth today.
          </motion.p>
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="/register" style={{ padding: '1.1rem 2.5rem', background: '#38bdf8', color: '#0f172a', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 20px rgba(56, 189, 248, 0.4)', transition: 'transform 0.2s' }} onMouseOver={(e)=>e.target.style.transform='translateY(-2px)'} onMouseOut={(e)=>e.target.style.transform='translateY(0)'}>
              Start for Free <ArrowRight size={20} />
            </Link>
            <Link href="/login" style={{ padding: '1.1rem 2.5rem', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.02)', color: '#f8fafc', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.125rem', transition: 'background 0.2s' }} onMouseOver={(e)=>e.target.style.background='rgba(255,255,255,0.05)'} onMouseOut={(e)=>e.target.style.background='rgba(255,255,255,0.02)'}>
              Watch Demo
            </Link>
          </motion.div>
          
          <motion.div variants={itemVariants} style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '3rem' }}>
            <div style={{ textAlign: 'center' }}>
               <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f8fafc' }}>$2M+</h4>
               <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Managed Securely</p>
            </div>
            <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ textAlign: 'center' }}>
               <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f8fafc' }}>10k+</h4>
               <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Active Accounts</p>
            </div>
             <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ textAlign: 'center' }}>
               <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f8fafc' }}>99.9%</h4>
               <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Uptime Guarantee</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <div style={{ width: '100%', background: '#090e17', padding: '6rem 2rem', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            style={{ maxWidth: '1200px', margin: '0 auto' }}
          >
            <motion.div variants={itemVariants} style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h3 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem', color: '#f8fafc' }}>Everything you need to scale.</h3>
              <p style={{ color: '#94a3b8', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>Stop using spreadsheets. Let advanced algorithms categorize your life so you can focus on enjoying it.</p>
            </motion.div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {/* Feature 1 */}
              <motion.div variants={itemVariants} style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '16px', textAlign: 'left', transition: 'border-color 0.3s' }} onMouseOver={(e)=>e.currentTarget.style.borderColor='rgba(56, 189, 248, 0.4)'} onMouseOut={(e)=>e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'}>
                <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem', color: '#38bdf8' }}>
                  <BarChart3 size={32} />
                </div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#f8fafc' }}>Real-time Analytics</h4>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Visualize your wealth instantly with beautifully animated Recharts components. Drill down into every cent with zero lag.</p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div variants={itemVariants} style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '16px', textAlign: 'left', transition: 'border-color 0.3s' }} onMouseOver={(e)=>e.currentTarget.style.borderColor='rgba(16, 185, 129, 0.4)'} onMouseOut={(e)=>e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'}>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem', color: '#10b981' }}>
                  <Brain size={32} />
                </div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#f8fafc' }}>OpenAI Integration</h4>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Chat interactively with your personal data. Get actionable advice on where to cut back spending next month.</p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div variants={itemVariants} style={{ background: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: '16px', textAlign: 'left', transition: 'border-color 0.3s' }} onMouseOver={(e)=>e.currentTarget.style.borderColor='rgba(244, 63, 94, 0.4)'} onMouseOut={(e)=>e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'}>
                <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '1rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem', color: '#f43f5e' }}>
                  <Target size={32} />
                </div>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#f8fafc' }}>Automated Goals</h4>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>Define specific targets and watch our system automatically calculate required pacing logic based on strict Mongoose parameters.</p>
              </motion.div>
            </div>
            
            <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', gap: '3rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontWeight: '500' }}><ShieldCheck size={20} color="#10b981" /> JWT Security Certified</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontWeight: '500' }}><Zap size={20} color="#eab308" /> MERN Stack Speed</div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', color: '#64748b', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#0b1120' }}>
        <p>&copy; {new Date().getFullYear()} FinAI Framework. Crafted for the Modern Web.</p>
      </footer>
    </div>
  );
}
