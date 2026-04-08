class Country {
  final String label;
  final String iso;
  final String code;

  const Country({
    required this.label,
    required this.iso,
    required this.code,
  });
}

const List<Country> countries = [
  Country(label: 'España', iso: 'ES', code: '+34'),
  Country(label: 'México', iso: 'MX', code: '+52'),
  Country(label: 'Colombia', iso: 'CO', code: '+57'),
  Country(label: 'Argentina', iso: 'AR', code: '+54'),
  Country(label: 'Venezuela', iso: 'VE', code: '+58'),
  Country(label: 'Chile', iso: 'CL', code: '+56'),
  Country(label: 'Perú', iso: 'PE', code: '+51'),
  Country(label: 'Ecuador', iso: 'EC', code: '+593'),
  Country(label: 'República Dominicana', iso: 'DO', code: '+1'),
  Country(label: 'Estados Unidos', iso: 'US', code: '+1'),
  Country(label: 'Brasil', iso: 'BR', code: '+55'),
  Country(label: 'Panamá', iso: 'PA', code: '+507'),
  Country(label: 'Costa Rica', iso: 'CR', code: '+506'),
  Country(label: 'Guatemala', iso: 'GT', code: '+502'),
];
