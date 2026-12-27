/* Mor Mahal card defaults and share-link encoding. */
(function () {
  const events = [
    { event:'Mehndi', date:'2027-03-12', time:'19:00', venue:'Family Residence, Karachi' },
    { event:'Nikah', date:'2027-03-13', time:'16:00', venue:'Jamia Masjid, Karachi' },
    { event:'Baraat', date:'2027-03-13', time:'20:00', venue:'Rose Garden Banquet, Karachi' },
    { event:'Walima', date:'2027-03-14', time:'20:00', venue:'Grand Marquee, Karachi' }
  ];

  window.THEMES = {
    'mor-mahal': {
      title:'Mor Mahal',
      opener:'seal',
      fx:'petal',
      icon:'🦚',
      colors:['#06332b','#0d5446','#e6c36a','#fbf3dc','#1aa394'],
      data:{
        n1:'Ayesha',
        n2:'Bilal',
        host:'Mr. & Mrs. Kamran Ahmed',
        photo:'',
        music:'assets/music/radha.mp3',
        whatsapp:'',
        dress:'Emerald, teal and gold',
        note:'Your prayers and presence are the greatest gift.',
        heading:'The Wedding Celebration of',
        date:'2027-03-13',
        time:'20:00',
        venue:'Rose Garden Banquet, Karachi',
        message:'With the blessings of Allah, we invite you to share in our joy.',
        events
      }
    }
  };

  const enc = (value) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))))
    .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const dec = (value) => JSON.parse(new TextDecoder().decode(
    Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0))));

  window.Custom = {
    load(theme) {
      const base = JSON.parse(JSON.stringify(THEMES[theme].data));
      const match = location.hash.match(/d=([\w-]+)/);
      if (!match) return { data:base, shared:false };
      try {
        const saved = dec(match[1]);
        for (const key in base) {
          if (key === 'events') {
            if (Array.isArray(saved.events)) base.events = saved.events.slice(0,8).map(event => ({
              event:String(event.event || ''),
              date:String(event.date || ''),
              time:String(event.time || ''),
              venue:String(event.venue || '')
            }));
          } else if (typeof saved[key] === 'string') {
            base[key] = saved[key].slice(0,400);
          }
        }
        return { data:base, shared:true };
      } catch (error) {
        return { data:base, shared:false };
      }
    },
    link(data) {
      return location.href.split(/[?#]/)[0] + '#d=' + enc(data);
    }
  };
})();
