import { useState } from "react";
import {
    FaKey,
    FaUnlock,
    FaLock,
    FaCopy,
    FaExclamationTriangle
} from "react-icons/fa";
import SEO from "../../components/SEO";
import forge from "node-forge";

export default function RSAKeyGen() {

    const [tamanoClave, setTamanoClave] = useState("2048");
    const [generando, setGenerando] = useState(false);
    const [clavePublica, setClavePublica] = useState("");
    const [clavePrivada, setClavePrivada] = useState("");
    const [error, setError] = useState("");

    async function handleGenerar() {
        // Activamos el indicador de generación y limpiamos resultados anteriores
        setGenerando(true);
        setError("");
        setClavePublica("");
        setClavePrivada("");

        try {
            // Generamos el par de claves RSA de forma asíncrona
            const keyPair = await new Promise((resolve, reject) => {
                forge.pki.rsa.generateKeyPair(
                    {
                        bits: parseInt(tamanoClave, 10),
                        e: 0x10001
                    },
                    (err, keyPair) => {
                        if (err) {
                            reject(err);
                        } else {
                            resolve(keyPair);
                        }
                    }
                );
            });

            // Convertimos la clave pública al formato PEM (SPKI)
            const publicKey = forge.pki.publicKeyToPem(keyPair.publicKey);

            // Convertimos la clave privada al formato PEM (PKCS#8)
            const privateKeyInfo = forge.pki.wrapRsaPrivateKey(
                forge.pki.privateKeyToAsn1(keyPair.privateKey)
            );

            const privateKey = forge.pem.encode({
                type: "PRIVATE KEY",
                body: forge.asn1.toDer(privateKeyInfo).getBytes()
            });

            // Guardamos ambas claves para mostrarlas en la interfaz.
            setClavePublica(publicKey);
            setClavePrivada(privateKey);

        } catch (err) {
            // Informamos si ocurre algún problema durante la generación o exportación
            console.error("Error al generar las claves RSA:", err);
            setError("Error al generar las claves RSA.");

        } finally {
            // Desactivamos el indicador independientemente del resultado.
            setGenerando(false);
        }
    }

    function handleTamanoClave(event) {
        setTamanoClave(event.target.value);
    }

    function handleCopiarPublica() {
        navigator.clipboard.writeText(clavePublica);
    }

    function handleCopiarPrivada() {
        navigator.clipboard.writeText(clavePrivada);
    }

    return (
        <div className="container py-4">
            <SEO
                title="Generador de Claves RSA"
                description="Genera pares de claves criptográficas RSA de forma local."
                keywords="rsa, keys, generador"
            />

            <div className="row justify-content-center">
                <div className="col-lg-10">

                    {/* Título */}
                    <h2 className="mb-3">
                        <FaKey className="me-2" />
                        Generador de Claves RSA
                    </h2>

                    <p className="text-body-secondary">
                        Genera un par de claves criptográficas RSA
                        de forma local.
                    </p>

                    {/* Configuración */}
                    <div className="card bg-dark border-secondary mb-4">
                        <div className="card-body">

                            <div className="mb-3">
                                <label
                                    htmlFor="keySize"
                                    className="form-label"
                                >
                                    Tamaño de clave
                                </label>

                                <select
                                    id="keySize"
                                    className="form-select"
                                    value={tamanoClave}
                                    onChange={handleTamanoClave}
                                    disabled={generando}
                                >
                                    <option value="2048">2048 bits</option>
                                    <option value="3072">3072 bits</option>
                                    <option value="4096">4096 bits</option>
                                </select>
                            </div>

                            <button
                                className="btn btn-primary w-100"
                                type="button"
                                onClick={handleGenerar}
                                disabled={generando}
                            >
                                {generando ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                            aria-hidden="true"
                                        />
                                        Generando claves...
                                    </>
                                ) : (
                                    <>
                                        <FaKey className="me-2" />
                                        Generar par de claves
                                    </>
                                )}
                            </button>

                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            <strong>Error:</strong> {error}
                        </div>
                    )}

                    {/* Resultados */}
                    {clavePublica && clavePrivada && (
                        <div className="row g-3">

                            {/* Clave pública */}
                            <div className="col-12">
                                <div className="card bg-dark border-secondary">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <span>
                                            <FaUnlock className="me-2 text-success" />
                                            Clave pública
                                        </span>

                                        <button
                                            className="btn btn-outline-secondary btn-sm"
                                            type="button"
                                            onClick={handleCopiarPublica}
                                            disabled={!clavePublica}
                                        >
                                            <FaCopy className="me-1" />
                                            Copiar
                                        </button>
                                    </div>

                                    <div className="card-body">
                                        <textarea
                                            className="form-control font-monospace"
                                            rows="6"
                                            readOnly
                                            value={clavePublica}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Clave privada */}
                            <div className="col-12">
                                <div className="card bg-dark border-secondary">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <span>
                                            <FaLock className="me-2 text-warning" />
                                            Clave privada
                                        </span>

                                        <button
                                            className="btn btn-outline-secondary btn-sm"
                                            type="button"
                                            onClick={handleCopiarPrivada}
                                            disabled={!clavePrivada}
                                        >
                                            <FaCopy className="me-1" />
                                            Copiar
                                        </button>
                                    </div>

                                    <div className="card-body">
                                        <textarea
                                            className="form-control font-monospace"
                                            rows="8"
                                            readOnly
                                            value={clavePrivada}
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}

                    {/* Advertencia de seguridad */}
                    <div className="alert alert-warning mt-4 mb-0" role="alert">
                        <FaExclamationTriangle className="me-2" />

                        <strong>Advertencia de seguridad</strong>

                        <p className="mb-0 mt-2">
                            La clave privada permite realizar operaciones
                            criptográficas en tu nombre. No la compartas
                            ni la publiques. Guárdala en un lugar seguro.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}