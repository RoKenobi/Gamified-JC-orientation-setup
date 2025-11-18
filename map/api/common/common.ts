import http from '../../utils/http';
export const elasticSearch = (params: any) => {
    return http({
        method: 'get',
        url: '/common/elastic/search',
        params: params
    });
}