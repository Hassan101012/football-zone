import jersey1 from '../assets/jersey-1.png'
import jersey2 from '../assets/jersey-2.png'
import jersey3 from '../assets/jersey-3.png'
import jersey4 from '../assets/jersey-4.png'
import jersey5 from '../assets/jersey-5.png'
import jersey6 from '../assets/jersey-6.png'
import crystalPalace from '../assets/crystal-palace.png'
import arsenalAway from '../assets/arsenal-away.png'
import arsenalThird from '../assets/arsenal-third.png'
import manchesterUnitedAway from '../assets/manchester-united-away.png'
import manchesterUnitedThird from '../assets/manchester-united-third.png'
import manchesterCityAway from '../assets/manchester-city-away.png'
import manchesterCityThird from '../assets/manchester-city-third.png'
import chelseaAway from '../assets/chelsea-away.png'
import chelseaThird from '../assets/chelsea-third.png'
import barcelonaAway from '../assets/barcelona-away.png'
import barcelonaThird from '../assets/barcelona-third.png'
import brightonAway from '../assets/brighton-away.png'
import brightonThird from '../assets/brighton-third.png'
import crystalPalaceAway from '../assets/crystal-palace-away.png'
import crystalPalaceThird from '../assets/crystal-palace-third.png'
import shorts1 from '../assets/shorts-1.png'
import shorts2 from '../assets/shorts-2.png'
import shorts3 from '../assets/shorts-3.png'
import shorts4 from '../assets/shorts-4.png'
import training1 from '../assets/training-1.png'
import training2 from '../assets/training-2.png'
import training3 from '../assets/training-3.png'
import training4 from '../assets/training-4.png'
import training5 from '../assets/training-5.png'
import training6 from '../assets/training-6.png'
import accessory1 from '../assets/accessory-1.png'
import accessory2 from '../assets/accessory-2.png'
import accessory3 from '../assets/accessory-3.png'
import accessory4 from '../assets/accessory-4.png'
import accessory5 from '../assets/accessory-5.png'
import boot1 from '../assets/boot-1.png'
import boot2 from '../assets/boot-2.png'
import boot3 from '../assets/boot-3.png'
import boot4 from '../assets/boot-4.png'
import boot5 from '../assets/boot-5.png'
import boot6 from '../assets/boot-6.png'
import national1 from '../assets/national-1.png'
import national2 from '../assets/national-2.png'
import national3 from '../assets/national-3.png'
import national4 from '../assets/national-4.png'
import national5 from '../assets/national-5.png'
import national6 from '../assets/national-6.png'
import national7 from '../assets/national-7.png'
import national8 from '../assets/national-8.png'
import old1 from '../assets/old-1.png'
import old2 from '../assets/old-2.png'
import old3 from '../assets/old-3.png'
import old4 from '../assets/old-4.png'
import old5 from '../assets/old-5.png'
import old6 from '../assets/old-6.png'
import old7 from '../assets/old-7.png'

const img = (id, w=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

export const categories = ['All', 'Jerseys', 'Boots', 'Training Wear', 'Shorts', 'Accessories', 'National Jerseys', 'Old Jerseys']

export const products = [
  { id: 1, name: 'Arsenal 26/27 Jersey', category: 'Jerseys', price: 28, quality: 'Premium', rating: 4.9, tag: '26/27', description: 'The Arsenal 26/27 jersey with breathable fabric and a comfortable match-day fit.', images: [jersey1, arsenalAway, arsenalThird], variants: ['Home', 'Away', 'Third'] },
  { id: 45, name: 'Crystal Palace 26/27 Jersey', category: 'Jerseys', price: 27, quality: 'Premium', rating: 4.7, tag: '26/27', description: 'A Crystal Palace 26/27 football jersey with a comfortable fit and classic club colors.', images: [crystalPalace, crystalPalaceAway, crystalPalaceThird], variants: ['Home', 'Away', 'Third'] },
  { id: 2, name: 'Manchester United 26/27 Jersey', category: 'Jerseys', price: 29, quality: 'Premium', rating: 4.8, tag: '26/27', description: 'A classic Manchester United 26/27 football shirt designed for supporters and everyday sportswear.', images: [jersey2, manchesterUnitedAway, manchesterUnitedThird], variants: ['Home', 'Away', 'Third'] },
  { id: 3, name: 'Manchester City 26/27 Jersey', category: 'Jerseys', price: 27, quality: 'Premium', rating: 4.7, tag: '26/27', description: 'A sharp Manchester City 26/27 jersey with a soft feel and moisture-managing comfort.', images: [jersey3, manchesterCityAway, manchesterCityThird], variants: ['Home', 'Away', 'Third'] },
  { id: 4, name: 'Chelsea 26/27 Jersey', category: 'Jerseys', price: 22, quality: 'Standard', rating: 4.6, tag: '26/27', description: 'A versatile Chelsea 26/27 jersey for match days, training and casual wear.', images: [jersey4, chelseaAway, chelseaThird], variants: ['Home', 'Away', 'Third'] },
  { id: 5, name: 'Barcelona 26/27 Jersey', category: 'Jerseys', price: 18, quality: 'Standard', rating: 4.5, tag: '26/27', description: 'Comfortable Barcelona 26/27 football style for young fans and junior players.', images: [jersey5, barcelonaAway, barcelonaThird], variants: ['Home', 'Away', 'Third'] },
  { id: 18, name: 'Brighton 26/27 Jersey', category: 'Jerseys', price: 26, quality: 'Premium', rating: 4.6, tag: '26/27', description: 'A Brighton 26/27 football jersey with a comfortable fit and classic blue-and-white design.', images: [jersey6, brightonAway, brightonThird], variants: ['Home', 'Away', 'Third'] },
  { id: 6, name: 'Gold Elite Football Boots', category: 'Boots', price: 64, quality: 'Premium', rating: 4.9, tag: 'TOP RATED', description: 'Gold elite football boots with a secure fit and responsive feel for match-day performance.', images: [boot1] },
  { id: 7, name: 'White Gold Football Boots', category: 'Boots', price: 72, quality: 'Premium', rating: 4.8, tag: 'PRO PICK', description: 'White-and-gold football boots designed for confident movement and close control.', images: [boot2] },
  { id: 8, name: 'Purple Speed Football Boots', category: 'Boots', price: 68, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'Purple speed football boots with a lightweight design for quick acceleration.', images: [boot3] },
  { id: 9, name: 'Blue Gold Football Boots', category: 'Boots', price: 66, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'Blue-and-gold football boots made for sharp movement and match-day control.', images: [boot4] },
  { id: 10, name: 'Black Teal Football Boots', category: 'Boots', price: 62, quality: 'Premium', rating: 4.6, tag: 'NEW', description: 'Black-and-teal football boots with a modern fit for firm-ground play.', images: [boot5] },
  { id: 11, name: 'White Black Football Boots', category: 'Boots', price: 70, quality: 'Premium', rating: 4.8, tag: 'NEW', description: 'White-and-black football boots with a streamlined profile and responsive feel.', images: [boot6] },
  { id: 19, name: 'Manchester United Training Set', category: 'Training Wear', price: 58, quality: 'Premium', rating: 4.8, tag: 'NEW', description: 'A Manchester United training set with a bold long-sleeve top and matching trousers.', images: [training1] },
  { id: 20, name: 'Manchester United Polo Training Set', category: 'Training Wear', price: 52, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'A Manchester United polo training set designed for warm-ups and everyday sportswear.', images: [training2] },
  { id: 21, name: 'Black Performance Training Set', category: 'Training Wear', price: 48, quality: 'Premium', rating: 4.6, tag: 'NEW', description: 'A black performance training set with a modern athletic fit for practice sessions.', images: [training3] },
  { id: 22, name: 'Blue Training Jacket Set', category: 'Training Wear', price: 55, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'A blue training jacket and trouser set made for movement and match-day preparation.', images: [training4] },
  { id: 23, name: 'Dark Training Jacket Set', category: 'Training Wear', price: 54, quality: 'Premium', rating: 4.6, tag: 'NEW', description: 'A dark training jacket set with matching trousers for warm-ups and active days.', images: [training5] },
  { id: 24, name: 'Manchester United White Training Top', category: 'Training Wear', price: 42, quality: 'Standard', rating: 4.5, tag: 'NEW', description: 'A lightweight white Manchester United training top with a clean athletic design.', images: [training6] },
  { id: 12, name: 'Performance Football Shorts', category: 'Shorts', price: 19, quality: 'Standard', rating: 4.6, tag: 'NEW', description: 'Lightweight performance football shorts with an easy fit for match days and training.', images: [shorts1] },
  { id: 13, name: 'Training Football Shorts', category: 'Shorts', price: 24, quality: 'Premium', rating: 4.8, tag: 'POPULAR', description: 'Comfortable training football shorts designed for unrestricted movement and all-day wear.', images: [shorts2] },
  { id: 14, name: 'Combat Training Shorts', category: 'Shorts', price: 26, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'Durable combat-style training shorts with a flexible fit for intense workouts.', images: [shorts3] },
  { id: 15, name: 'Classic Athletic Shorts', category: 'Shorts', price: 21, quality: 'Standard', rating: 4.5, tag: '', description: 'Classic athletic shorts with a clean design for training, gym sessions and everyday wear.', images: [shorts4] },
  { id: 25, name: 'Training Marker Set', category: 'Accessories', price: 18, quality: 'Standard', rating: 4.5, tag: 'NEW', description: 'A colorful football training marker set for drills, agility work and pitch setup.', images: [accessory1] },
  { id: 26, name: 'Training Cone Set', category: 'Accessories', price: 22, quality: 'Standard', rating: 4.6, tag: 'NEW', description: 'Durable orange training cones for football drills and structured practice sessions.', images: [accessory2] },
  { id: 27, name: 'Agility Disc Set', category: 'Accessories', price: 24, quality: 'Premium', rating: 4.7, tag: 'NEW', description: 'A colorful agility disc set with carrying straps for football training exercises.', images: [accessory3] },
  { id: 28, name: 'Orange Training Cones', category: 'Accessories', price: 16, quality: 'Standard', rating: 4.5, tag: 'NEW', description: 'A set of bright orange training cones for football drills and match preparation.', images: [accessory4] },
  { id: 29, name: 'Football Training Accessory Kit', category: 'Accessories', price: 32, quality: 'Premium', rating: 4.8, tag: 'NEW', description: 'A complete football training accessory kit with markers, discs and a carry bag.', images: [accessory5] },
  { id: 30, name: 'Somalia National Jersey', category: 'National Jerseys', price: 50, quality: 'Premium', rating: 4.7, tag: 'NATIONAL', description: 'A Somalia national team jersey with a clean blue design and football-inspired details.', images: [national1] },
  { id: 31, name: 'Argentina National Jersey', category: 'National Jerseys', price: 30, quality: 'Premium', rating: 4.9, tag: 'NATIONAL', description: 'An Argentina national team jersey featuring the iconic sky-blue and white stripes.', images: [national2] },
  { id: 32, name: 'Portugal National Jersey', category: 'National Jerseys', price: 29, quality: 'Premium', rating: 4.8, tag: 'NATIONAL', description: 'A Portugal national team jersey with a bold red design and comfortable match-day fit.', images: [national3] },
  { id: 33, name: 'France National Jersey', category: 'National Jerseys', price: 29, quality: 'Premium', rating: 4.8, tag: 'NATIONAL', description: 'A France national team jersey in a deep blue color with a modern football silhouette.', images: [national4] },
  { id: 34, name: 'Germany National Jersey', category: 'National Jerseys', price: 29, quality: 'Premium', rating: 4.8, tag: 'NATIONAL', description: 'A Germany national team jersey with a clean white design and classic details.', images: [national5] },
  { id: 35, name: 'Brazil National Jersey', category: 'National Jerseys', price: 30, quality: 'Premium', rating: 4.9, tag: 'NATIONAL', description: 'A Brazil national team jersey with a bright yellow design and comfortable athletic fit.', images: [national6] },
  { id: 36, name: 'Morocco National Jersey', category: 'National Jerseys', price: 28, quality: 'Premium', rating: 4.7, tag: 'NATIONAL', description: 'A Morocco national team jersey in red with green accents and a modern match-day look.', images: [national7] },
  { id: 37, name: 'England National Jersey', category: 'National Jerseys', price: 30, quality: 'Premium', rating: 4.8, tag: 'NATIONAL', description: 'An England national team jersey with a classic white design and football-inspired details.', images: [national8] },
  { id: 38, name: 'Manchester United 2007-08 Old Jersey', category: 'Old Jerseys', price: 36, quality: 'Premium', rating: 4.9, tag: 'CLASSIC', description: 'A classic Manchester United red jersey inspired by the 2007-08 era.', images: [old1] },
  { id: 39, name: 'Barcelona 2011-12 Old Jersey', category: 'Old Jerseys', price: 38, quality: 'Premium', rating: 4.9, tag: 'CLASSIC', description: 'A classic Barcelona home jersey with red-and-blue stripes and Qatar Airways styling.', images: [old2] },
  { id: 40, name: 'Chelsea 2007-08 Old Jersey', category: 'Old Jerseys', price: 34, quality: 'Premium', rating: 4.8, tag: 'CLASSIC', description: 'A classic Chelsea blue jersey inspired by the Samsung-sponsored era.', images: [old3] },
  { id: 41, name: 'Real Madrid 2017-18 Old Jersey', category: 'Old Jerseys', price: 35, quality: 'Premium', rating: 4.8, tag: 'CLASSIC', description: 'A classic Real Madrid away jersey with a teal design and Fly Emirates sponsor.', images: [old4] },
  { id: 42, name: 'Real Madrid 2015-16 Old Jersey', category: 'Old Jerseys', price: 37, quality: 'Premium', rating: 4.9, tag: 'CLASSIC', description: 'A classic Real Madrid purple jersey featuring Ronaldo and Fly Emirates styling.', images: [old5] },
  { id: 43, name: 'Barcelona 2015-16 Old Jersey', category: 'Old Jerseys', price: 36, quality: 'Premium', rating: 4.8, tag: 'CLASSIC', description: 'A classic Barcelona away jersey in red and navy with Qatar Airways styling.', images: [old6] },
  { id: 44, name: 'Arsenal 2005-06 Old Jersey', category: 'Old Jerseys', price: 35, quality: 'Premium', rating: 4.8, tag: 'CLASSIC', description: 'A classic Arsenal burgundy jersey inspired by the 2005-06 season.', images: [old7] }
]