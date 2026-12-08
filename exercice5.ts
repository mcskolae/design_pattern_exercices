type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type HttpRequest = {
  method: HttpMethod;
  url: string;
  headers: Record<string, string>;
  body?: string;
  params: Record<string, string>;
};

class HttpRequestBuilder {
  private method: HttpMethod = "GET";
  private headers: Record<string, string> = {};
  private body?: string;
  private params: Record<string, string> = {};

  constructor(private readonly url: string) {}

  setMethod(method: HttpMethod): this {
    this.method = method;
    return this;
  }

  addHeader(name: string, value: string): this {
    this.headers[name] = value;
    return this;
  }

  setBody(body: string): this {
    this.body = body;
    return this;
  }

  addParam(name: string, value: string): this {
    this.params[name] = value;
    return this;
  }

  build(): HttpRequest {
    return {
      method: this.method,
      url: this.url,
      headers: this.headers,
      body: this.body,
      params: this.params,
    };
  }
}

export {};
