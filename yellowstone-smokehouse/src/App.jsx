import { useState, useEffect } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Bondiola Ahumada",
    subtitle: "LOW & SLOW · 8 HORAS",
    desc: "Cerdo seleccionado, condimentado y ahumado durante 8 horas a baja temperatura sobre leña. Mantecosa por dentro, corteza oscura por fuera. 20 minutos al horno y está lista. Envasada al vacío. 1kg – 1.3kg.",
    price: 30000,
    img: "/bondiola.jpg",
  },
  {
    id: 2,
    name: "Ribs Ahumadas",
    subtitle: "HUMO LENTO · 6 HORAS",
    desc: "Costillas de vaca condimentadas, 6 horas de humo lento hasta que la carne se separa sola del hueso. Calentás 10 minutos y listo. Envasadas al vacío. Porción individual.",
    price: 20000,
    img: "/ribs.jpg",
  },
  {
    id: 3,
    name: "Chorizo Ahumado",
    subtitle: "ESPECIAS PROPIAS · AHUMADO",
    desc: "Cerdo de primera, condimentado con nuestra mezcla propia de especias y ahumado. Profundidad de sabor que no conseguís a la parrilla sola. A la plancha, al horno o a la brasa, cinco minutos y están. Envasados al vacío. Por unidad.",
    price: 10000,
    img: "/chorizos.jpg",
  },
];

const WHATSAPP_NUMBER = "5491133730949";

const formatPrice = (n) => "$" + n.toLocaleString("es-AR");

export default function App() {
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = Object.values(cart).reduce((s, q) => s + q, 0);
  const totalPrice = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] || 0) * p.price, 0
  );

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) =>
    setCart((c) => {
      const n = { ...c };
      if (n[id] > 1) n[id]--;
      else delete n[id];
      return n;
    });

  const sendWhatsApp = () => {
    const lines = PRODUCTS.filter((p) => cart[p.id])
      .map((p) => `• ${cart[p.id]}x ${p.name} (${formatPrice(p.price * cart[p.id])})`);
    const msg = encodeURIComponent(
      `*Nuevo pedido — Yellowstone Smokehouse*\n\n${lines.join("\n")}\n\n*Total: ${formatPrice(totalPrice)}*\n\nNombre: ${customerName || "(sin especificar)"}\nDirección: ${customerAddress || "(sin especificar)"}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const NAV_ITEMS = [
    { id: "inicio", label: "Inicio" },
    { id: "menu", label: "Menú" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <div style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, background: "#0d0b09", color: "#ede4d8", minHeight: "100vh", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: 56, background: scrolled ? "rgba(13,11,9,0.97)" : "rgba(13,11,9,0.8)",
        borderBottom: "1px solid #7a3010",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 1.5rem", backdropFilter: "blur(12px)",
        transition: "background 0.3s"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }} onClick={() => scrollTo("inicio")}>
          <img src="/logo.png" alt="Yellowstone Smokehouse" style={{ height: 32, width: "auto" }} />
          <span style={{ fontFamily: "'Teko', sans-serif", fontSize: "1.2rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#b07450" }}>
            Yellowstone
          </span>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => scrollTo(item.id)} style={{
              fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem",
              letterSpacing: "0.25em", textTransform: "uppercase",
              color: "#6a605a", background: "none", border: "none",
              padding: "0 1rem", height: 56, cursor: "pointer",
              borderRight: "1px solid rgba(255,255,255,0.04)",
              transition: "color 0.2s",
            }}
              onMouseOver={(e) => (e.target.style.color = "#b07450")}
              onMouseOut={(e) => (e.target.style.color = "#6a605a")}
            >
              {item.label}
            </button>
          ))}

          {/* Cart button */}
          <button onClick={() => setShowCart(true)} style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem",
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: totalItems > 0 ? "#0d0b09" : "#b07450",
            background: totalItems > 0 ? "#c44a0a" : "none",
            border: totalItems > 0 ? "none" : "1px solid #7a3010",
            padding: "0.5rem 1.2rem", marginLeft: "1rem", cursor: "pointer",
            transition: "all 0.3s", display: "flex", alignItems: "center", gap: "0.5rem"
          }}>
            <span>Pedido</span>
            {totalItems > 0 && <span style={{ background: "#0d0b09", color: "#c44a0a", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 600 }}>{totalItems}</span>}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "5rem 2rem 4rem", position: "relative", overflow: "hidden",
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, #231810 0%, #0d0b09 70%)"
      }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(176,116,80,0.06), transparent)", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ marginBottom: "2rem" }}>
            <img src="/logo.png" alt="Yellowstone Smokehouse" style={{ height: 220, width: "auto" }} />
          </div>
          <p style={{
            fontFamily: "'Barlow', sans-serif", fontSize: "0.95rem", fontWeight: 300,
            color: "#6a605a", maxWidth: 420, margin: "0 auto", lineHeight: 1.8,
            textAlign: "center"
          }}>
            Ahumados artesanales. Leña y tiempo. Delivery en Buenos Aires.
          </p>
          <button onClick={() => scrollTo("menu")} style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem",
            letterSpacing: "0.25em", textTransform: "uppercase",
            color: "#0d0b09", background: "#c44a0a", border: "none",
            padding: "1rem 2.5rem", marginTop: "2.5rem", cursor: "pointer",
            transition: "all 0.3s"
          }}
            onMouseOver={(e) => (e.target.style.background = "#d45f18")}
            onMouseOut={(e) => (e.target.style.background = "#c44a0a")}
          >
            Ver Menú
          </button>
        </div>

        <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, transparent, #7a3010)" }} />
        </div>
      </section>

      {/* MENU / PRODUCTS */}
      <section id="menu" style={{ padding: "6rem 0", background: "#171210" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.62rem",
            letterSpacing: "0.5em", textTransform: "uppercase", color: "#c44a0a",
            display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem"
          }}>
            <span>Menú</span>
            <span style={{ flex: 1, height: 1, background: "rgba(196,74,10,0.2)", maxWidth: 200 }} />
          </div>
          <h2 style={{
            fontFamily: "'Teko', sans-serif", fontSize: "clamp(2rem, 5vw, 3.8rem)",
            fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase",
            color: "#ede4d8", lineHeight: 1, margin: "0 0 1rem"
          }}>
            Nuestros Cortes
          </h2>
          <p style={{
            fontSize: "0.92rem", lineHeight: 1.85, color: "#b0a89e",
            maxWidth: 500, marginBottom: "3rem"
          }}>
            Cada pieza es ahumada a leña, envasada al vacío el mismo día. Elegí, armá tu pedido y coordinamos por WhatsApp.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2px" }}>
            {PRODUCTS.map((p) => (
              <div key={p.id} style={{ background: "#0d0b09", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <img src={p.img} alt={p.name} loading="lazy" style={{
                    width: "100%", height: 280, objectFit: "cover",
                    display: "block", filter: "brightness(0.85)",
                    transition: "transform 0.5s"
                  }}
                    onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
                    onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    background: "linear-gradient(to top, rgba(13,11,9,0.95) 0%, transparent 100%)",
                    height: "60%", pointerEvents: "none"
                  }} />
                </div>
                <div style={{ padding: "1.5rem 1.8rem 1.8rem", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.62rem",
                    letterSpacing: "0.3em", textTransform: "uppercase", color: "#c44a0a",
                    marginBottom: "0.5rem"
                  }}>
                    {p.subtitle}
                  </div>
                  <h3 style={{
                    fontFamily: "'Teko', sans-serif", fontSize: "1.8rem", fontWeight: 600,
                    letterSpacing: "0.05em", textTransform: "uppercase", color: "#ede4d8",
                    lineHeight: 1, margin: "0 0 0.8rem"
                  }}>
                    {p.name}
                  </h3>
                  <p style={{
                    fontSize: "0.85rem", lineHeight: 1.75, color: "#b0a89e",
                    flex: 1, marginBottom: "1.2rem"
                  }}>
                    {p.desc}
                  </p>
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    borderTop: "1px solid rgba(176,116,80,0.15)", paddingTop: "1rem"
                  }}>
                    <span style={{
                      fontFamily: "'Teko', sans-serif", fontSize: "1.6rem", fontWeight: 500,
                      color: "#c8882a"
                    }}>
                      {formatPrice(p.price)}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      {cart[p.id] && (
                        <>
                          <button onClick={() => removeFromCart(p.id)} style={{
                            width: 32, height: 32, background: "none",
                            border: "1px solid #7a3010", color: "#b07450",
                            cursor: "pointer", fontSize: "1rem", display: "flex",
                            alignItems: "center", justifyContent: "center"
                          }}>−</button>
                          <span style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontSize: "1rem", color: "#ede4d8", minWidth: 24, textAlign: "center"
                          }}>
                            {cart[p.id]}
                          </span>
                        </>
                      )}
                      <button onClick={() => addToCart(p.id)} style={{
                        fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem",
                        letterSpacing: "0.2em", textTransform: "uppercase",
                        color: "#0d0b09", background: "#c44a0a", border: "none",
                        padding: cart[p.id] ? "0.45rem" : "0.6rem 1.5rem",
                        cursor: "pointer", width: cart[p.id] ? 32 : "auto",
                        height: cart[p.id] ? 32 : "auto",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "background 0.2s"
                      }}
                        onMouseOver={(e) => (e.target.style.background = "#d45f18")}
                        onMouseOut={(e) => (e.target.style.background = "#c44a0a")}
                      >
                        {cart[p.id] ? "+" : "Agregar"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO / FAQ */}
      <section id="contacto" style={{ padding: "6rem 0", background: "#0d0b09" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.62rem",
            letterSpacing: "0.5em", textTransform: "uppercase", color: "#c44a0a",
            display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem"
          }}>
            <span>Contacto</span>
            <span style={{ flex: 1, height: 1, background: "rgba(196,74,10,0.2)", maxWidth: 200 }} />
          </div>
          <h2 style={{
            fontFamily: "'Teko', sans-serif", fontSize: "clamp(2rem, 5vw, 3.8rem)",
            fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase",
            color: "#ede4d8", lineHeight: 1, margin: "0 0 3rem"
          }}>
            Preguntas Frecuentes
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2px" }}>
            {[
              { q: "¿Cómo hago un pedido?", a: "Elegí tus productos acá arriba, armá tu pedido y hacé click en 'Enviar por WhatsApp'. Recibimos tu mensaje, confirmamos y coordinamos la entrega." },
              { q: "¿Cuánto tarda la entrega?", a: "Coordinamos día y franja horaria por WhatsApp. Generalmente dentro de las 24hs." },
              { q: "¿Qué medios de pago aceptan?", a: "Transferencia bancaria y efectivo en la entrega. Te pasamos los datos por WhatsApp al confirmar." },
              { q: "¿Hasta dónde llegan?", a: "Hacemos delivery en AMBA, Buenos Aires y Capital Federal. Consultá por WhatsApp por cualquier duda o inquietud." },
              { q: "¿Cómo viene envasado?", a: "Todo sale envasado al vacío el mismo día del ahumado. Mantiene la frescura y el sabor intactos." },
              { q: "¿Cómo lo caliento?", a: "Cada producto tiene instrucciones simples. La bondiola: 20 min al horno. Las ribs: 10 min. Los chorizos: 5 min a la plancha o brasa." },
            ].map((faq, i) => (
              <div key={i} style={{
                background: "#171210", padding: "2rem",
                borderTop: "2px solid #7a3010"
              }}>
                <h4 style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.8rem",
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  color: "#b07450", marginBottom: "0.8rem"
                }}>
                  {faq.q}
                </h4>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.75, color: "#b0a89e" }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#0d0b09", borderTop: "1px solid rgba(122,48,16,0.3)",
        padding: "3rem 1.5rem", display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: "1rem"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
          <img src="/logo.png" alt="Yellowstone Smokehouse" style={{ height: 28, width: "auto" }} />
          <span style={{
            fontFamily: "'Teko', sans-serif", fontSize: "1.3rem", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", color: "#b07450"
          }}>
            Yellowstone Smokehouse
          </span>
        </div>
        <span style={{
          fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.62rem",
          letterSpacing: "0.35em", textTransform: "uppercase", color: "#6a605a"
        }}>
          Buenos Aires · Ahumados Artesanales
        </span>
      </footer>

      {/* CART DRAWER */}
      {showCart && (
        <div style={{ position: "fixed", inset: 0, zIndex: 300 }}>
          <div onClick={() => setShowCart(false)} style={{
            position: "absolute", inset: 0,
            background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)"
          }} />
          <div style={{
            position: "absolute", right: 0, top: 0, bottom: 0,
            width: "min(420px, 90vw)", background: "#171210",
            borderLeft: "1px solid #7a3010", display: "flex",
            flexDirection: "column", overflow: "hidden"
          }}>
            <div style={{
              padding: "1.5rem", borderBottom: "1px solid rgba(176,116,80,0.15)",
              display: "flex", alignItems: "center", justifyContent: "space-between"
            }}>
              <h3 style={{
                fontFamily: "'Teko', sans-serif", fontSize: "1.8rem", fontWeight: 600,
                letterSpacing: "0.05em", textTransform: "uppercase", color: "#ede4d8", margin: 0
              }}>
                Tu Pedido
              </h3>
              <button onClick={() => setShowCart(false)} style={{
                background: "none", border: "none", color: "#6a605a",
                fontSize: "1.5rem", cursor: "pointer", padding: "0.5rem"
              }}>✕</button>
            </div>

            <div style={{ flex: 1, overflow: "auto", padding: "1rem 1.5rem" }}>
              {totalItems === 0 ? (
                <p style={{ color: "#6a605a", textAlign: "center", marginTop: "3rem" }}>
                  Tu pedido está vacío. Elegí algo del menú.
                </p>
              ) : (
                <>
                  {PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                    <div key={p.id} style={{
                      display: "flex", alignItems: "center", gap: "1rem",
                      padding: "1rem 0", borderBottom: "1px solid rgba(176,116,80,0.1)"
                    }}>
                      <img src={p.img} alt={p.name} style={{
                        width: 60, height: 60, objectFit: "cover", borderRadius: 4
                      }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{
                          fontFamily: "'Teko', sans-serif", fontSize: "1.1rem", fontWeight: 600,
                          textTransform: "uppercase", color: "#ede4d8", margin: 0
                        }}>
                          {p.name}
                        </h4>
                        <span style={{ fontSize: "0.85rem", color: "#c8882a" }}>
                          {formatPrice(p.price)}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <button onClick={() => removeFromCart(p.id)} style={{
                          width: 28, height: 28, background: "none",
                          border: "1px solid #7a3010", color: "#b07450",
                          cursor: "pointer", fontSize: "0.9rem",
                          display: "flex", alignItems: "center", justifyContent: "center"
                        }}>−</button>
                        <span style={{ minWidth: 20, textAlign: "center", color: "#ede4d8", fontFamily: "'Barlow Condensed', sans-serif" }}>
                          {cart[p.id]}
                        </span>
                        <button onClick={() => addToCart(p.id)} style={{
                          width: 28, height: 28, background: "#c44a0a",
                          border: "none", color: "#0d0b09",
                          cursor: "pointer", fontSize: "0.9rem",
                          display: "flex", alignItems: "center", justifyContent: "center"
                        }}>+</button>
                      </div>
                    </div>
                  ))}

                  <div style={{ marginTop: "1.5rem" }}>
                    <label style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem",
                      letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a605a",
                      display: "block", marginBottom: "0.4rem"
                    }}>Nombre</label>
                    <input
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Tu nombre"
                      style={{
                        width: "100%", background: "#0d0b09", border: "1px solid #363b42",
                        color: "#ede4d8", padding: "0.7rem 1rem", fontSize: "0.9rem",
                        fontFamily: "'Barlow', sans-serif", marginBottom: "1rem",
                        outline: "none", boxSizing: "border-box"
                      }}
                    />
                    <label style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem",
                      letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a605a",
                      display: "block", marginBottom: "0.4rem"
                    }}>Dirección de entrega</label>
                    <input
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Calle, número, barrio"
                      style={{
                        width: "100%", background: "#0d0b09", border: "1px solid #363b42",
                        color: "#ede4d8", padding: "0.7rem 1rem", fontSize: "0.9rem",
                        fontFamily: "'Barlow', sans-serif",
                        outline: "none", boxSizing: "border-box"
                      }}
                    />
                  </div>
                </>
              )}
            </div>

            {totalItems > 0 && (
              <div style={{
                padding: "1.5rem", borderTop: "1px solid rgba(176,116,80,0.15)",
                background: "#0d0b09"
              }}>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  marginBottom: "1rem"
                }}>
                  <span style={{
                    fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem",
                    letterSpacing: "0.2em", textTransform: "uppercase", color: "#6a605a"
                  }}>Total</span>
                  <span style={{
                    fontFamily: "'Teko', sans-serif", fontSize: "2rem", fontWeight: 600,
                    color: "#c8882a"
                  }}>{formatPrice(totalPrice)}</span>
                </div>
                <button onClick={sendWhatsApp} style={{
                  width: "100%", fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "#fff", background: "#25D366", border: "none",
                  padding: "1rem", cursor: "pointer", display: "flex",
                  alignItems: "center", justifyContent: "center", gap: "0.6rem",
                  transition: "background 0.2s"
                }}
                  onMouseOver={(e) => (e.target.style.background = "#20bd5a")}
                  onMouseOut={(e) => (e.target.style.background = "#25D366")}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Enviar pedido por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating cart button (mobile) */}
      {totalItems > 0 && !showCart && (
        <button onClick={() => setShowCart(true)} style={{
          position: "fixed", bottom: "1.5rem", right: "1.5rem", zIndex: 100,
          background: "#c44a0a", color: "#0d0b09", border: "none",
          width: 56, height: 56, borderRadius: "50%", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(196,74,10,0.4)",
          fontFamily: "'Teko', sans-serif", fontSize: "1.3rem", fontWeight: 600
        }}>
          {totalItems}
        </button>
      )}
    </div>
  );
}
