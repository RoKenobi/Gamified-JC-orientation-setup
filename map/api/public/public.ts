import http from '../../utils/http';
export class PublicApi {
    public static routingsvcRoute(params: any) {
        return http({
            method: 'get',
            url: '/public/routingsvc/route',
            params: params
        });
    }
}