import 'package:flutter_test/flutter_test.dart';
import 'package:skyco_app/app/app_identity.dart';

void main() {
  test('SkyCo app identity remains explicit', () {
    expect(AppIdentity.applicationId, 'online.skyco.skyco_app');
    expect(AppIdentity.displayName, 'SkyCo');
  });
}
