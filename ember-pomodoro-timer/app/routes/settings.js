import Route from '@ember/routing/route';

export default class SettingsRoute extends Route {

    setupController(controller) {
        super.setupController(...arguments);
        controller.workMinutes = 25;
        controller.restMinutes = 5;

    }
}



/**O que é o `setupController`?**

Numa Route, os dados que o template precisa não vivem na Route diretamente —
vivem num **Controller**. O `setupController` é um 
método que o Ember chama automaticamente quando entras na rota, e é onde defines os valores iniciais que o template vai usar.*/
