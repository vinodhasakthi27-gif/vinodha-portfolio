import {
  Component,
  inject,
  signal,
  OnDestroy
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  LucideAngularModule,
  Mail,
  MapPin,
  Linkedin,
  Github,
  ArrowUpRight,
  CircleCheck,
  CircleAlert,
  X
} from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnDestroy {

  readonly Mail = Mail;
  readonly MapPin = MapPin;
  readonly Linkedin = Linkedin;
  readonly Github = Github;
  readonly ArrowUpRight = ArrowUpRight;
  readonly CircleCheck = CircleCheck;
  readonly CircleAlert = CircleAlert;
  readonly X = X;

  private fb = inject(FormBuilder);

  email = 'vinoprofessional27@gmail.com';

  linkedinUrl =
    'https://www.linkedin.com/in/vinodhasakthi27';

  githubUrl =
    'https://github.com/vinodhasakthi27-gif';

  gmailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1&to='
    + encodeURIComponent(this.email);

  private formEndpoint =
    'https://formspree.io/f/xbgyoqyd';

  isSubmitting = signal(false);

  toast = signal<{
    type: 'success' | 'error';
    title: string;
    message: string;
  } | null>(null);

  private toastTimer?: ReturnType<typeof setTimeout>;

  contactForm = this.fb.nonNullable.group({

    name: [
      '',
      [Validators.required, Validators.minLength(2)]
    ],

    email: [
      '',
      [Validators.required, Validators.email]
    ],

    subject: [
      '',
      [Validators.required, Validators.minLength(3)]
    ],

    message: [
      '',
      [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(2000)
      ]
    ]

  });

  get controls() {
    return this.contactForm.controls;
  }

  showToast(
    type: 'success' | 'error',
    title: string,
    message: string
  ): void {

    this.closeToast();

    this.toast.set({
      type,
      title,
      message
    });

    this.toastTimer = setTimeout(() => {
      this.toast.set(null);
    }, 5000);
  }

  closeToast(): void {

    clearTimeout(this.toastTimer);
    this.toast.set(null);

  }

  async onSubmit(): Promise<void> {

    if (this.isSubmitting()) {
      return;
    }

    if (this.contactForm.invalid) {

      this.contactForm.markAllAsTouched();
      return;

    }

    this.isSubmitting.set(true);

    const formData = this.contactForm.getRawValue();

    try {

      const response = await fetch(this.formEndpoint, {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },

        body: JSON.stringify(formData)

      });

      if (response.ok) {

        this.contactForm.reset();

        this.showToast(
          'success',
          'Message sent successfully!',
          'Thank you for reaching out.'
        );

      } else if (response.status === 429) {

        this.showToast(
          'error',
          'Submission limit reached',
          'Please try again later.'
        );

      } else {

        this.showToast(
          'error',
          'Unable to send message',
          'Please try again later.'
        );

      }

    } catch {

      this.showToast(
        'error',
        'Connection error',
        'Please check your internet connection.'
      );

    } finally {

      this.isSubmitting.set(false);

    }

  }

  ngOnDestroy(): void {
    clearTimeout(this.toastTimer);
  }

}