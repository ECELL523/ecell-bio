/* Dados iniciais do site. Depois que o Supabase estiver ligado,
   o site passa a usar o que você salvar no painel /admin. */
window.ECELL_PADRAO = {
  titulo: "ECELL DISTRIBUIDORA",
  msg: "Oi, pode me ajudar?",
  rodape: "🎉 Junte-se à nossa família de clientes! Escolha a unidade mais próxima e melhore o seu negócio com os melhores produtos a preços irresistíveis. Estamos prontos para ajudá-lo a alcançar o sucesso que você deseja! 🚀",
  social: [
    {ic:"ig",    nome:"Instagram Ecell",       url:"https://www.instagram.com/ecellacessorios"},
    {ic:"ig",    nome:"Instagram Shop Barber", url:"https://www.instagram.com/ecellshopbarber"},
    {ic:"play",  nome:"Google Play",           url:"https://play.google.com/store/apps/details?id=br.inf.ecell.ecellacess"},
    {ic:"apple", nome:"App Store",             url:"https://apps.apple.com/app/id1531213629"}
  ],
  paginas: [
    {id:"shop-barber", emoji:"✂️", nome:"Shop Barber", mapaInicio:"https://maps.google.com/maps?q=Shop+Barber", mapa:"",
      contatos:[{nome:"Vendedor Virtual",numero:"556593095868",obs:""},{nome:"Vendedor Externo",numero:"5565984467798",obs:""}], links:[]},
    {id:"varzea-grande", emoji:"🏪", nome:"Ecell Várzea Grande MT", mapaInicio:"https://maps.app.goo.gl/hLNXtLoAAh2CsSnDA", mapa:"https://maps.app.goo.gl/9t3NTkeEQVKF1kSA8",
      contatos:[{nome:"Vendedora Alessandra",numero:"556584553274",obs:"Atacado e Varejo"},{nome:"Vendedora Rhauanny",numero:"556584010699",obs:""},{nome:"Vendedora Gislayne",numero:"556584735979",obs:""}], links:[]},
    {id:"sinop", emoji:"🏪", nome:"Ecell Sinop MT", mapaInicio:"https://maps.app.goo.gl/JN5Yb5YapTRNHWXZ9", mapa:"https://maps.app.goo.gl/tDYsjyxvWnM7cCfM6",
      contatos:[{nome:"Vendedora Thaina",numero:"556696072111",obs:""},{nome:"Vendedora Amabely",numero:"556696132111",obs:""}], links:[]},
    {id:"rondonopolis", emoji:"🏪", nome:"Ecell Rondonópolis MT", mapaInicio:"https://maps.app.goo.gl/cBcFDcoqoVDVPjqD7", mapa:"",
      contatos:[{nome:"Atendente Virtual",numero:"556699152111",obs:"Apenas Retirada"}], links:[]},
    {id:"atendimento-virtual", emoji:"💻", nome:"Ecell Atendimento Virtual", mapaInicio:"", mapa:"",
      contatos:[{nome:"Vendedor Fred",numero:"556596060999",obs:"Atacado"},{nome:"Vendedora Dayane",numero:"556596003189",obs:"Atacado"},{nome:"Vendedora Juliane",numero:"556592024603",obs:"Atacado"},{nome:"Vendedora Cristina",numero:"556596622479",obs:"Atacado e Varejo"},{nome:"Vendedora Jessyca",numero:"556592281747",obs:"Atacado e Varejo"}], links:[]},
    {id:"departamentos", emoji:"📦", nome:"Outros Departamentos", mapaInicio:"", mapa:"",
      contatos:[{nome:"Brindes e Gravação a Laser",numero:"556584778077",obs:""},{nome:"Troca ou Devolução",numero:"556581279773",obs:""},{nome:"RH - Recursos Humanos",numero:"556584348850",obs:""},{nome:"Financeiro I",numero:"5565999559088",obs:""},{nome:"Financeiro II",numero:"5565984057217",obs:""}], links:[]},
    {id:"siga", emoji:"📱", nome:"Siga a gente!", mapaInicio:"", mapa:"", contatos:[],
      links:[{nome:"Instagram Ecell Acessorios",url:"https://www.instagram.com/ecellacessorios"},{nome:"Tiktok Ecell Acessorios",url:"https://www.tiktok.com/@lojaecell_oficial"},{nome:"Instagram Shop Barber",url:"https://www.instagram.com/ecellshopbarber"}]},
    {id:"app", emoji:"📲", nome:"Baixe nosso App!", mapaInicio:"", mapa:"", contatos:[],
      links:[{nome:"Baixar no Google Play",url:"https://play.google.com/store/apps/details?id=br.inf.ecell.ecellacess"},{nome:"Baixar na App Store",url:"https://apps.apple.com/app/id1531213629"}]}
  ]
};
