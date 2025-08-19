import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  user: any = null;
  form = this.fb.group({
    name: [''],
    password: ['']
  });
  message = '';

  constructor(private fb: FormBuilder, private auth: AuthService) {}

  ngOnInit() {
    this.auth.me().subscribe(u => {
      this.user = u;
      this.form.patchValue({ name: u.name });
    });
  }

  save() {
    this.message = '';
    this.auth.updateProfile(this.form.value as any).subscribe({
      next: (u) => { this.user = u; this.message = 'Profile updated.'; },
      error: () => this.message = 'Update failed'
    });
  }
}
