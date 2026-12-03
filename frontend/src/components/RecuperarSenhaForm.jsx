// `useState` guarda a frase devolvida pela API e o erro do envio, se houver.
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
// Pede à API o e-mail com o link de redefinição.
import { usuarioService } from '../services/usuarioService'
import styles from '../styles/components/RecuperarSenhaForm.module.css'
 
const esquema = z.object({
  email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
})
 
/**
 * Pede à API (`POST /usuarios/esqueci-senha`) um link de redefinição, que ela
 * envia por e-mail pelo Resend. A API responde a MESMA frase exista ou não a
 * conta – não revelar se um e-mail está cadastrado é prática de segurança –,
 * e a tela só repete essa frase.
 */
function RecuperarSenhaForm() {
  // `null` = mostra o formulário; com a frase da API = mostra a confirmação.
  const [mensagem, setMensagem] = useState(null)
  // Erro do envio (ex.: o serviço de e-mail não respondeu -> 503 da API).
  const [erroGeral, setErroGeral] = useState(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquema) })
 
  // Só é chamada se a validação passar: pede o link à API e mostra a resposta.
  async function aoSubmeter({ email }) {
    setErroGeral(null)
    try {
      const resposta = await usuarioService.solicitarRedefinicao(email)
      setMensagem(resposta.mensagem)
    } catch (erro) {
      setErroGeral(erro.message)
    }
  }
 
  if (mensagem) {
    return (
      <Card className={styles.card}>
        <h1 className={styles.titulo}>Verifique seu e-mail</h1>
        <p className={styles.mensagem}>{mensagem}</p>
        <Link to="/login" className={styles.link}>
          Voltar para o login
        </Link>
      </Card>
    )
  }
 
  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Recuperar senha</h1>
      <p className={styles.mensagem}>Informe seu e-mail e enviaremos instruções de recuperação.</p>
      <form onSubmit={handleSubmit(aoSubmeter)} className={styles.formulario} noValidate>
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        {erroGeral ? (
          <p role="alert" className={styles.erroGeral}>
            {erroGeral}
          </p>
        ) : null}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar instruções'}
        </Button>
      </form>
      <p className={styles.rodape}>
        <Link to="/login">Voltar para o login</Link>
      </p>
    </Card>
  )
}
 
export { RecuperarSenhaForm }