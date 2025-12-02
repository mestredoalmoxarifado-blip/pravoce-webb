'use client'
import React from 'react'

export default function Login({ onLogin }: { onLogin: (u: any) => void }) {
  const [user, setUser] = React.useState('')
  const [pass, setPass] = React.useState('')
  const [mode, setMode] = React.useState<'login'|'register'>('login')
  const [regUser, setRegUser] = React.useState('')
  const [regPass, setRegPass] = React.useState('')
  const [notice, setNotice] = React.useState('')

  React.useEffect(() => {
    if (!localStorage.getItem('pv_users')) {
      localStorage.setItem('pv_users', JSON.stringify([{user:'guest', pass:'guest123'}]))
      setNotice('Bem-vindo! Crie uma conta para começar.')
    }
  },[])

  const login = (e: React.FormEvent) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('pv_users') || '[]')
    const found = users.find((u:any) => u.user === user && u.pass === pass)
    if (!found) return alert('Credenciais inválidas')
    localStorage.setItem('pv_auth', JSON.stringify(found))
    onLogin(found)
  }

  const register = (e: React.FormEvent) => {
    e.preventDefault()
    if (!regUser || !regPass) return alert('Preencha tudo')
    const list = JSON.parse(localStorage.getItem('pv_users') || '[]')
    if (list.find((u:any) => u.user === regUser)) return alert('Usuário já existe')
    list.push({user:regUser, pass:regPass})
    localStorage.setItem('pv_users', JSON.stringify(list))
    setNotice('Criado com sucesso! Agora faça login.')
    setMode('login')
  }

  return (
    <div className="login-root pageRoot">
      <div className="panel" style={{maxWidth:520}}>
        <div style={{textAlign:'center'}}>
          <img src="/pngpv.png" style={{height:82}} />
          <h2 style={{margin:0, fontSize:30}}>Pra Você</h2>
          <p style={{margin:0, opacity:.8}}>Guarde lembranças especiais</p>
        </div>

        {mode === 'login' ? (
          <form onSubmit={login} style={{marginTop:20, display:'flex', flexDirection:'column', gap:14}}>
            <input placeholder="Usuário" value={user} onChange={e=>setUser(e.target.value)} style={{padding:14, borderRadius:10, border:'1px solid #333', background:'transparent', color:'#fff'}} />
            <input type="password" placeholder="Senha" value={pass} onChange={e=>setPass(e.target.value)} style={{padding:14, borderRadius:10, border:'1px solid #333', background:'transparent', color:'#fff'}} />
            <button className="btnSmall" style={{padding:12}} type="submit">Entrar</button>
            <button type="button" className="btnSmall" style={{padding:12}} onClick={()=>setMode('register')}>Cadastrar</button>
          </form>
        ) : (
          <form onSubmit={register} style={{marginTop:20, display:'flex', flexDirection:'column', gap:14}}>
            <input placeholder="Novo usuário" value={regUser} onChange={e=>setRegUser(e.target.value)} style={{padding:14, borderRadius:10, border:'1px solid #333', background:'transparent', color:'#fff'}} />
            <input type="password" placeholder="Senha" value={regPass} onChange={e=>setRegPass(e.target.value)} style={{padding:14, borderRadius:10, border:'1px solid #333', background:'transparent', color:'#fff'}} />
            <button className="btnSmall" style={{padding:12}} type="submit">Criar</button>
            <button type="button" className="btnSmall" style={{padding:12}} onClick={()=>setMode('login')}>Voltar</button>
          </form>
        )}

        {notice && <p style={{marginTop:10, opacity:.8}}>{notice}</p>}
      </div>
    </div>
  )
}
