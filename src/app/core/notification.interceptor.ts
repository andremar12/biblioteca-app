import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const notificationInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) {
          const method = req.method.toUpperCase();
          if (!['POST', 'PUT', 'DELETE'].includes(method)) {
            return;
          }
          const message = event.headers.get('X-Message') || `sucesso!`;
          if (event.status >= 200 && event.status < 300) {
            toastr.success(message, 'Sucesso');
          } else if (event.status >= 400 && event.status < 500) {
            toastr.warning(message, 'Atenção');
          } else if (event.status >= 500) {
            toastr.error(message, 'Erro');
          }
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error.status < 500){
          const errorMessage = error.error?.message || error.statusText || 'Erro ao processar requisição';
          toastr.warning(errorMessage, 'Atenção');
        }else{
          const errorMessage = error.error?.message || error.statusText || 'Erro ao processar requisição';
          toastr.error(errorMessage, 'Erro');
        }
      }
    })
  );
};
