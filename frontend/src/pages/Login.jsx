import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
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
        setLoading(true);

        try {
            const data = await loginUser(form);

            localStorage.setItem("token", data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            navigate("/dashboard");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-container auth-login">
            <section className="auth-art" aria-hidden="true">
                <div className="auth-art-top">
                    <span className="auth-brand-mark">
                        <svg viewBox="0 0 40 40" fill="none">
                            <path d="M8 8H32V32H8V8Z" stroke="currentColor" strokeWidth="2" />
                            <path d="M14 20L18 24L27 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" />
                        </svg>
                    </span>
                    <span>ESTÚDIO DE ORGANIZAÇÃO</span>
                </div>

                <div className="auth-art-copy">
                    <span className="auth-kicker">SEU TEMPO, SEU RITMO</span>
                    <h2>Um dia de cada vez.<br /><em>Uma tarefa por vez.</em></h2>
                    <p>Abra espaço para o que realmente importa. O próximo passo começa aqui.</p>
                </div>

                <div className="auth-illustration auth-illustration-login">
                    <div className="auth-illustration-grid"></div>
                    <svg viewBox="0 0 480 360" fill="none">
                        <path d="M42 302H435" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M82 302V82H337V302" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity=".5" />
                        <path d="M116 107H303V273H116V107Z" fill="#F4F0E6" stroke="#183B35" strokeWidth="2" />
                        <path d="M116 107H303V145H116V107Z" fill="#183B35" />
                        <circle cx="137" cy="126" r="4" fill="#E8C978" />
                        <circle cx="153" cy="126" r="4" fill="#C65D3B" />
                        <circle cx="169" cy="126" r="4" fill="#F4F0E6" />
                        <path d="M139 171H280" stroke="#D9D2C4" strokeWidth="2" />
                        <rect x="139" y="190" width="14" height="14" stroke="#C65D3B" strokeWidth="2" />
                        <path d="M142 197L146 201L153 193" stroke="#C65D3B" strokeWidth="2" />
                        <path d="M163 197H267" stroke="#183B35" strokeWidth="2" />
                        <rect x="139" y="221" width="14" height="14" stroke="#B9B09F" strokeWidth="2" />
                        <path d="M163 228H251" stroke="#B9B09F" strokeWidth="2" />
                        <rect x="139" y="252" width="14" height="14" stroke="#B9B09F" strokeWidth="2" />
                        <path d="M163 259H237" stroke="#B9B09F" strokeWidth="2" />
                        <path d="M335 166L369 132L402 166L369 200L335 166Z" fill="#E8C978" stroke="#183B35" strokeWidth="2" />
                        <path d="M369 147V185M350 166H388" stroke="#183B35" strokeWidth="2" />
                        <path d="M63 236L84 215L105 236L84 257L63 236Z" fill="#C65D3B" />
                        <circle cx="369" cy="251" r="23" stroke="#183B35" strokeWidth="2" />
                        <path d="M358 251L366 259L381 243" stroke="#183B35" strokeWidth="2.5" />
                        <path d="M337 79L344 65L351 79L365 86L351 93L344 107L337 93L323 86L337 79Z" fill="#C65D3B" />
                        <path d="M102 55H157" stroke="#183B35" strokeWidth="2" />
                        <path d="M102 63H139" stroke="#183B35" strokeWidth="2" />
                    </svg>
                    <span className="auth-illustration-caption">FIG. 01 — O PLANO EM MOVIMENTO</span>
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
                        <span className="auth-kicker">BEM-VINDO DE VOLTA</span>
                        <h1>Que bom<br />ter você <em>de volta.</em></h1>
                        <p>Entre para acessar suas tarefas.</p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-field">
                            <label htmlFor="login-email">Email</label>
                            <input
                                id="login-email"
                                type="email"
                                name="email"
                                placeholder="Seu email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="login-password">Senha</label>
                            <input
                                id="login-password"
                                type="password"
                                name="password"
                                placeholder="Sua senha"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button className="auth-submit" type="submit" disabled={loading}>
                            <span>{loading ? "Entrando..." : "Entrar"}</span>
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M4 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
                            </svg>
                        </button>
                    </form>

                    {error && (
                        <p className="error auth-feedback" role="alert">{error}</p>
                    )}

                    <p className="auth-switch">
                        Não possui uma conta?
                        <Link to="/cadastro">Cadastre-se <span aria-hidden="true">↗</span></Link>
                    </p>

                    <div className="auth-panel-note">
                        <span>01 / 02</span>
                        <span>UM ESPAÇO PARA RECOMEÇAR</span>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Login;
