import Service from '@ember/service';
import {tracked} from '@glimmer/tracking';

export default class TimerSettingsService extends Service {
    @tracked workMinutes = this._load('workMinutes', 25);
    @tracked breakMinutes = this._load('breakMinutes', 5);
    @tracked history = []; // lista de sessões completadas


    // carrega do localStorage, ou usa o valor por defeito se não existir
    _load(key, defaultValue) {
        const saved = localStorage.getItem(key);
        return saved ? Number(saved) : defaultValue;
    }

    // guarda no localStorage
    _save(key, value) {
        localStorage.setItem(key, value);
    }

    get workSeconds() {
        return this.workMinutes * 60;
    }

    get breakSeconds() {
        return this.breakMinutes * 60;
    }

  addHistoryEntry(type) {
    const now = new Date();  
    // JavaScript puro —  cria um objeto que representa o momento atual com data e hora completa.  Guardas isso na variável now.js

    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    // spread operator — cria um array novo com todos os items antigos + o novo
    this.history = [
      ...this.history,
    // O ...this.history "espalha" todos os items do array atual. É como dizer "copia tudo o que já estava aqui" e depois adicionas o item novo no final.
      { type, time }  // vai para o array history e carrega o type (work, break) e o time (14:05);
    ];
  }

    // chamado quando o utilizador clica Save nas settings
    saveSettings(workMinutes, breakMinutes) {
        this.workMinutes = workMinutes;
        this.breakMinutes = breakMinutes;
        this._save('workMinutes', workMinutes);
        this._save('breakMinutes', breakMinutes);
    }
    


}
