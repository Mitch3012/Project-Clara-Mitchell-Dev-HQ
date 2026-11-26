import { Component, output, HostListener } from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';

@Component({
  imports: [A11yModule],
  selector: 'app-clara-modal',
  styleUrl: './clara-modal.css',
  templateUrl: './clara-modal.html',
})
export class ClaraModal {
  close = output<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeModal();
  }

  closeModal(): void {
    this.close.emit();
  }
}
