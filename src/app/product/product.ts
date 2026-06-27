import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
    data:any=[];
    constructor(private api:ApiService,private cdr:ChangeDetectorRef){}
    ngOnInit(){
      this.api.getAllProducts().subscribe((res:any)=>{
        this.data=res
        this.cdr.detectChanges()
      })
    }
}
