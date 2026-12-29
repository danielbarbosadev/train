async function carregarNavegacao() {
    const host = document.querySelector('#nav-container');
    if (!host) return;

    const response = await fetch(new URL('../components/bottom-nav.html', import.meta.url));

    if (!response.ok) throw new Error('Não foi possível carregar a navegação.');
    
    host.innerHTML = await response.text();

    const atual = location.pathname.split('/').pop() || 'index.html';
    const mapa = {  'index.html': 'treino', 
                    'progresso.html': 'progresso', 
                    'perfil.html': 'perfil' 
                };

    host.querySelector('#' + (mapa[atual] || 'treino'))?.classList.add('ativo');
    
    if (window.lucide) lucide.createIcons({ root: host });
}
carregarNavegacao().catch(console.error);