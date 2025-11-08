
import axios, { AxiosInstance } from "axios";
import { serviceInterceptors } from "./interceptors";
import { config } from "../../config";


export interface ApiConfig {
  service: string; // must be a key in config.services
  headers?: Record<string, string>;
  defaultParams?: Record<string, string | number>;
}

export class ApiClient {
  private axios: AxiosInstance;
  private defaultParams?: Record<string, string | number>;

  constructor({ service, defaultParams, headers }: ApiConfig) {
    this.defaultParams = defaultParams;

    // lookup host + port for this service
    const svc = config.services[service];
    if (!svc) {
      throw new Error(`Unknown service key "${service}" in config.services`);
    }

    this.axios = axios.create({
      baseURL: `http://${svc.host}:${svc.port}`,
      timeout: 50000,
      headers,
    });

    // attach your interceptor (auth + refresh) to every protected client
    const attach = serviceInterceptors[service];
    if (attach) {
      attach(this.axios);
    }
  }

  private createURL(endpoint: string, params?: Record<string, string | number>): string {
    const searchParam = new URLSearchParams({
      ...this.defaultParams,
      ...params,
    } as Record<string, string>);
    return `${endpoint}${searchParam.toString()}`;
  }

  /** GET /resource?params */

  async getRequest<T>(endpoint: string, params?: Record<string, string | number>): Promise<T> {
    const url = this.createURL(endpoint, params);
    const { data } = await this.axios.get<T>(url);
    return data;
  }

  /** GET /resource/:id?params */
  async getRequestByParam<T>(endpoint: string, id: string | number | null | undefined, params?: Record<string, string | number>): Promise<T> {
    const url = this.createURL(`${endpoint}/${id}`, params);
    const { data } = await this.axios.get<T>(url);
    return data;
  }

  /** DELETE /resource/:id */
  async deleteRequest<T = void>(endpoint: string, id: string | number): Promise<T> {
    const { data } = await this.axios.delete<T>(`${endpoint}/${id}`);
    return data;
  }

  /** POST /resource  (body = payload) */
  async createRequest<T, U = T>(endpoint: string, payload: U): Promise<T> {
    const { data } = await this.axios.post<T>(endpoint, payload);
    return data;
  }

  /** PUT /resource/:id  (body = payload) */
  //   async updateRequest<T, U = Partial<T>>(endpoint: string, id: string | number | null, payload: U): Promise<T> {
  //     const { data } = await this.axios.put<T>(`${endpoint}/${id}`, payload);
  //     return data;
  //   }
  // }

  async updateRequest<T, U = Partial<T>>(endpoint: string, idOrPayload: string | number | U, payload?: U): Promise<T> {
    let url = endpoint;
    let dataToSend: U;

    if (typeof idOrPayload === "string" || typeof idOrPayload === "number") {
      url = `${endpoint}/${idOrPayload}`;
      dataToSend = payload!;
    } else {
      dataToSend = idOrPayload as U;
    }

    const { data } = await this.axios.put<T>(url, dataToSend);
    return data;
  }

  async putFormDataRequest<T>(endpoint: string, formData: FormData): Promise<T> {
    const { data } = await this.axios.put<T>(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  }

  async postFormDataRequest<T>(endpoint: string, formData: FormData): Promise<T> {
    const { data } = await this.axios.post<T>(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  }

  async getBlobRequest(endpoint: string, params?: Record<string, string | number>): Promise<Blob> {
    const url = this.createURL(endpoint, params);
    const { data } = await this.axios.get(url, { responseType: "blob" });
    return data;
  }

  async getBlobRequestByParam(endpoint: string, id: string | number | null | undefined, params?: Record<string, string | number>): Promise<Blob> {
    const url = this.createURL(`${endpoint}/${id}`, params);
    const { data } = await this.axios.get(url, { responseType: "blob" });
    return data;
  }

  async uploadFileRequest<T>(endpoint: string, formData: FormData, extraHeaders?: Record<string, string>): Promise<T> {
    const { data } = await this.axios.put<T>(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...extraHeaders,
      },
    });
    return data;
  }

  async uploadAttachment<T>(endpoint: string, formData: FormData, extraHeaders?: Record<string, string>): Promise<T> {
    const { data } = await this.axios.post<T>(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...extraHeaders,
      },
    });
    return data;
  }

  async getRaw<T>(url: string, config: Record<string, any> = {}): Promise<T> {
    const { data } = await this.axios.get<T>(url, config);
    return data;
  }
}
