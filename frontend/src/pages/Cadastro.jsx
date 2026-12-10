import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Cadastro() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (form.name.trim().length === 0) {
            setError("Informe seu nome.");
            return;
        }

        if (form.password.length < 6) {
            setError("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        setLoading(true);

        try {
            await registerUser({
                ...form,
                name: form.name.trim()
            });

            setMessage("Cadastro realizado com sucesso!");

            setTimeout(() => {
                navigate("/");
            }, 1200);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-container auth-register">
            <section className="auth-art" aria-hidden="true">
                <div className="auth-art-top">
                    <span className="auth-brand-mark">
                        <svg viewBox="0 0 40 40" fill="none">
                            <path d="M8 8H32V32H8V8Z" stroke="currentColor" strokeWidth="2" />
                            <path d="M14 20L18 24L27 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
                        </svg>
                    </span>
                    <span>ESTÚDIO DE ORGANIZAÇÃO</span>
                </div>

                <div className="auth-art-copy">
                    <span className="auth-kicker">UM NOVO COMEÇO</span>
                    <h2>Ideias no papel.<br /><em>Planos em prática.</em></h2>
                    <p>Organize seus próximos passos e construa uma rotina que faça sentido para você.</p>
                </div>

                <div className="auth-illustration auth-illustration-register">
                    <div className="auth-illustration-grid"></div>
                    <svg viewBox="0 0 480 360" fill="none">
                        <path d="M40 302H438" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M109 91H336V278H109V91Z" fill="#F4F0E6" stroke="#183B35" strokeWidth="2" />
                        <path d="M109 91H336V135H109V91Z" fill="#183B35" />
                        <path d="M133 113H225" stroke="#F4F0E6" strokeWidth="2" />
                        <path d="M133 160H309" stroke="#D9D2C4" strokeWidth="2" />
                        <path d="M133 184H274" stroke="#D9D2C4" strokeWidth="2" />
                        <path d="M133 208H302" stroke="#D9D2C4" strokeWidth="2" />
                        <path d="M133 232H246" stroke="#D9D2C4" strokeWidth="2" />
                        <path d="M133 256H288" stroke="#D9D2C4" strokeWidth="2" />
                        <path d="M80 72L95 57L110 72L95 87L80 72Z" fill="#C65D3B" />
                        <path d="M350 102L366 86L382 102L366 118L350 102Z" fill="#E8C978" stroke="#183B35" strokeWidth="1.5" />
                        <circle cx="371" cy="227" r="36" fill="#E8C978" stroke="#183B35" strokeWidth="2" />
                        <path d="M371 207V247M351 227H391" stroke="#183B35" strokeWidth="3" />
                        <path d="M63 252L70 238L77 252L91 259L77 266L70 280L63 266L49 259L63 252Z" fill="#C65D3B" />
                        <path d="M282 56H326" stroke="#183B35" strokeWidth="2" />
                        <path d="M282 64H312" stroke="#183B35" strokeWidth="2" />
                        <path d="M176 135V91" stroke="#E8C978" strokeWidth="3" />
                        <path d="M162 91H190" stroke="#E8C978" strokeWidth="3" />
                    </svg>
                    <span className="auth-illustration-caption">FIG. 02 — UMA PÁGINA EM BRANCO</span>
                </div>

                <div className="auth-art-footer">
                    <span>TASKFLOW</span>
                    <span>MENOS RUÍDO. MAIS INTENÇÃO.</span>
                </div>
            </section>

            <section className="auth-panel">
                <div className="auth-panel-inner">
                    <div className="auth-mobile-brand">
                        <span className="auth-brand-mark">
                            <svg viewBox="0 0 40 40" fill="none">
                                <path d="M8 8H32V32H8V8Z" stroke="currentColor" strokeWidth="2" />
                                <path d="M14 20L18 24L27 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
                            </svg>
                        </span>
                        <span>TaskFlow</span>
                    </div>

                    <div className="auth-form-heading">
                        <span className="auth-kicker">COMECE POR AQUI</span>
                        <h1>Vamos colocar<br />as ideias <em>em ordem.</em></h1>
                        <p>Cadastre-se para organizar suas tarefas.</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-field">
                            <label htmlFor="register-name">Nome</label>
                            <input
                                id="register-name"
                                type="text"
                                name="name"
                                placeholder="Seu nome"
                                value={form.name}
                                onChange={handleChange}
                                maxLength="100"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="register-email">Email</label>
                            <input
                                id="register-email"
                                type="email"
                                name="email"
                                placeholder="Seu email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="register-password">Senha</label>
                            <input
                                id="register-password"
                                type="password"
                                name="password"
                                placeholder="Crie uma senha"
                                value={form.password}
                                onChange={handleChange}
                                minLength="6"
                                maxLength="128"
                                required
                            />
                        </div>

                        <button className="auth-submit" type="submit" disabled={loading}>
                            <span>{loading ? "Cadastrando..." : "Cadastrar"}</span>
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M4 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
                            </svg>
                        </button>
                    </form>

                    {error && (
                        <p className="error auth-feedback" role="alert">{error}</p>
                    )}

                    {message && (
                        <p className="success auth-feedback" role="status">{message}</p>
                    )}

                    <p className="auth-switch">
                        Já possui uma conta?
                        <Link to="/">Fazer login <span aria-hidden="true">↗</span></Link>
                    </p>

                    <div className="auth-panel-note">
                        <span>02 / 02</span>
                        <span>TODO PLANO COMEÇA COM UM PASSO</span>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Cadastro;
