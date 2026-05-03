export default function HeritagePage() {
  return (
    <main>
      <section className="container section grid story-grid">
        <div>
          <p className="eyebrow">Our Philosophy</p>
          <h1 className="h1">Conscious Indulgence</h1>
          <p className="muted" style={{ fontSize: 18 }}>Saffron & Walnut sits at the intersection of nature&apos;s bounty and human craftsmanship. We source through trusted farms and artisan partners so the luxury remains tactile, honest, and deeply sensory.</p>
          <p className="muted">Every product page, hamper, and corporate program can be enriched by Sanity-managed origin stories, harvest notes, certificates, press quotes, and seasonal editorial modules.</p>
        </div>
        <div className="product-image" style={{ aspectRatio: "1" }}>
          <img className="image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPCoq8ovdHgk5aB7V4jqr9dH-s_5OgMeYSFvZndh_IIrYWEDGj8d8uLYEWUAJ9HkXzbKk_RENNZl0tdUa4PHejJqEYvq5CW14FdV-SApUCZCz1lB0sho2cm2aLdSRLHMVwgLkvQlewRp7JHWr83fuv2J7mvyGlwfwMSD25eS2Tyyv1mGmbv72Aja7VuEMBUGoy87O1IyZdTUTEspew2SU-D6kUxQ9_a0etz8DH1axLoe4KP4XxIVOvrT9XYUL8_1qW5xhZfmlapQ7q" alt="Walnut artisan" />
        </div>
      </section>
      <section className="band section">
        <div className="container grid product-grid">
          {["Ethically Sourced", "Plastic Free", "Lab Tested", "Global Ready"].map((item) => (
            <div className="card" style={{ padding: 28 }} key={item}>
              <h2 className="h3">{item}</h2>
              <p className="muted">A clear operational promise surfaced across product pages, checkout, and gifting programs.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
