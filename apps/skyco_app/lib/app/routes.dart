import 'package:material_ui/material_ui.dart';

import '../features/chronos/chronos_screen.dart';
import '../features/float/float_screen.dart';
import '../features/grocery/grocery_screen.dart';

abstract final class AppRoutes {
  static const String chronos = '/chronos';
  static const String grocery = '/grocery';
  static const String float = '/float';

  static Map<String, WidgetBuilder> get productRoutes => {
    chronos: (_) => const ChronosScreen(),
    grocery: (_) => const GroceryScreen(),
    float: (_) => const FloatScreen(),
  };
}
