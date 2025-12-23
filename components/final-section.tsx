export function FinalSection() {
  return (
    <section className="py-20 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] text-[#E50914]/20 text-5xl animate-float">❤</div>
        <div className="absolute top-[15%] right-[15%] text-[#E50914]/15 text-4xl animate-float-delay">❤</div>
        <div className="absolute bottom-[25%] left-[20%] text-[#E50914]/10 text-3xl animate-float-slow">❤</div>
        <div className="absolute bottom-[20%] right-[25%] text-[#E50914]/20 text-5xl animate-float">❤</div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <p className="text-white text-2xl md:text-4xl font-light leading-relaxed text-balance">
          E ainda temos muitos episódios para viver juntos.
        </p>
      </div>
    </section>
  )
}
