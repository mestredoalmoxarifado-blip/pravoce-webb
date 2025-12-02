'use client'
import React from 'react'

function readMedia() {
  try { return JSON.parse(localStorage.getItem('pv_media') || '[]') }
  catch { return [] }
}

export default function Gallery({ user, onLogout }: { user: any, onLogout: () => void }) {

  const [items, setItems] = React.useState(() => readMedia())
  const [caption, setCaption] = React.useState('')
  const [mediaFile, setMediaFile] = React.useState<File|null>(null)
  const [coverFile, setCoverFile] = React.useState<File|null>(null)
  const [modal, setModal] = React.useState(false)
  const [avatarOpen, setAvatarOpen] = React.useState(false)
  const [playing, setPlaying] = React.useState<number|null>(null)

  React.useEffect(() => {
    localStorage.setItem('pv_media', JSON.stringify(items))
  }, [items])

  const add = async () => {
    if (!mediaFile) return alert('Escolha mídia')
    const valid = ['image/','audio/','video/']
    if (!valid.some(v => mediaFile.type.startsWith(v))) return alert('Tipo não suportado')
    if (mediaFile.type.startsWith('audio/') && !coverFile) return alert('Áudios precisam de capa')

    const read = (file:File) => new Promise<string>((res)=>{
      const r = new FileReader()
      r.onload = ()=>res(r.result as string)
      r.readAsDataURL(file)
    })

    const src = await read(mediaFile)
    let cover = null
    if (coverFile) cover = await read(coverFile)

    const next = [{ id: Date.now(), author: user.user, caption, src, cover, type: mediaFile.type }, ...items]
    setItems(next)
    setCaption(''); setMediaFile(null); setCoverFile(null); setModal(false)
  }

  const del = (id:number) => {
    const item = items.find(i=>i.id===id)
    if (!item) return
    if (item.author !== user.user) return alert('Só quem criou pode remover')
    setItems(items.filter(i=>i.id!==id))
  }

  const initials = (u:string) => u ? u[0].toUpperCase() : "?"

  return (
    <div className="gallery-root pageRoot">

      <header className="topbar">
        <div><img src="/pngpv.png" style={{height:44}} /></div>

        <div style={{display:'flex',alignItems:'center',position:'relative',gap:10}}>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:13, opacity:.7}}>Olá,</div>
            <strong>{user.user}</strong>
          </div>

          <div className="avatar" onClick={()=>setAvatarOpen(v=>!v)}>{initials(user.user)}</div>

          {avatarOpen && (
            <div className="avatarDrop">
              <button onClick={()=>{ setAvatarOpen(false); onLogout(); }}>Sair</button>
            </div>
          )}
        </div>
      </header>

      <div className="panel fadeIn">
        <main className="grid" style={{marginTop:10}}>
          {items.length===0 && <p style={{opacity:.7}}>Nenhuma mídia ainda...</p>}

          {items.map(it=>(
            <article key={it.id} className="card fadeIn">

              <div className="mediaWrap">
                {it.type.startsWith('image/') && <img src={it.src} style={{width:'100%',height:'100%',objectFit:'cover'}} />}
                {it.type.startsWith('video/') && <video controls src={it.src} style={{width:'100%',height:'100%',objectFit:'cover'}} />}
                {it.type.startsWith('audio/') && it.cover && (
                  <div style={{position:'relative',width:'100%',height:'100%'}}>
                    <img src={it.cover} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                    <div style={{position:'absolute',left:10,right:10,bottom:10,background:'rgba(0,0,0,0.45)',padding:8,borderRadius:8,display:'flex',alignItems:'center',gap:8}}>
                      <audio controls src={it.src} style={{width:'100%'}} onPlay={()=>setPlaying(it.id)} onPause={()=>setPlaying(null)} onEnded={()=>setPlaying(null)} />
                      <div className={playing===it.id ? 'eq audioPlaying' : 'eq'}><div className="bar bar1"></div><div className="bar bar2"></div><div className="bar bar3"></div></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="caption">
                <p>{it.caption}</p>
                <div className="meta">
                  <span>por {it.author}</span>
                  {it.author===user.user && <button className="btnSmall" onClick={()=>del(it.id)}>Remover</button>}
                </div>
              </div>
            </article>
          ))}
        </main>
      </div>

      <button className="fab" onClick={()=>setModal(true)}>+</button>

      {modal && (
        <div className="modalBack" onClick={()=>setModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h3>Adicionar mídia</h3>
            <label>Arquivo (imagem / áudio / vídeo)</label>
            <input type="file" accept="image/*,audio/*,video/*" onChange={e=>setMediaFile(e.target.files?.[0]||null)} />
            <label>Imagem de capa (obrigatória para áudios)</label>
            <input type="file" accept="image/*" onChange={e=>setCoverFile(e.target.files?.[0]||null)} />
            <input type="text" placeholder="Legenda..." value={caption} onChange={e=>setCaption(e.target.value)} style={{padding:12,borderRadius:10,marginTop:14}} />
            <div style={{display:'flex',gap:10,marginTop:14}}><button className="btnSmall" onClick={add}>Enviar</button><button className="btnSmall" onClick={()=>setModal(false)}>Cancelar</button></div>
          </div>
        </div>
      )}

    </div>
  )
}
