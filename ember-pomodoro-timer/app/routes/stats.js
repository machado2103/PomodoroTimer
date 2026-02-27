import Route from '@ember/routing/route';
import {service} from '@ember/service';

export default class StatsRoute extends Route {
    @service api;

    async model(){
        const stats = await this.api.getStats();
        return stats;
    }

    setupController(controller, model) {
        super.setupController(controller, model);
        controller.todayMinutes = model.today_minutes;
        controller.weekMinutes = model.week_minutes;
        controller.totalMinutes = model.total_minutes;
        controller.isLoading = false;
    }

}

/*
O que é o model() na Route:
O método model() é chamado automaticamente pelo Ember quando navegas para a rota. 
É o sítio certo para carregar dados externos — o Ember espera que a 
Promise resolva antes de renderizar o template. O resultado do model() é passado automaticamente para o setupController.
*/
