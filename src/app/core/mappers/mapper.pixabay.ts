import { MyPixabayImage } from "../../shared/interfaces/myPixabay.interface";
import { PixabayImage } from "../../shared/interfaces/pixabayImage.interface";



export class PixabayMapper{


  static mapPixabayImageToMyPixabayImage(item: PixabayImage):MyPixabayImage{
    return{
      id: item.id,
      imageHeight: item.imageHeight,
      imageWidth: item.imageWidth,
      largeImageURL: item.largeImageURL,
      previewURL: item.previewURL,
      tags: item.tags,
      webformatURL: item.webformatURL
    }
  }

  static mapPixabayImageToMyPixabayImageArray(items: PixabayImage[]):MyPixabayImage[]
  {
    return items.map(this.mapPixabayImageToMyPixabayImage);
  }



}
