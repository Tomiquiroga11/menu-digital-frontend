import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  Account,
  ChangeEmailRequest,
  ChangePasswordRequest,
  DeleteAccountRequest,
  UpdateAccountRequest,
} from '../models/account';

@Injectable({ providedIn: 'root' })
export class AccountApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/account`;

  get(): Observable<Account> {
    return this.http.get<Account>(this.baseUrl);
  }

  update(request: UpdateAccountRequest): Observable<Account> {
    return this.http.put<Account>(this.baseUrl, request);
  }

  changePassword(request: ChangePasswordRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/password`, request);
  }

  changeEmail(request: ChangeEmailRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/email`, request);
  }

  delete(request: DeleteAccountRequest): Observable<void> {
    return this.http.delete<void>(this.baseUrl, { body: request });
  }
}