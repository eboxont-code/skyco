import 'package:material_ui/material_ui.dart';

import 'brand_tokens.dart';
import 'routes.dart';

class ToolsScreen extends StatelessWidget {
  const ToolsScreen({super.key});

  static const _tools = [
    ('Chronos', AppRoutes.chronos, 'Seven calendar systems in one view.'),
    (
      'Grocery Packs',
      AppRoutes.grocery,
      'A practical shopping list, already sorted.',
    ),
    ('Float', AppRoutes.float, 'See what is left after pay and bills.'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(BrandTokens.spaceMedium),
      children: [
        Text('Your tools', style: Theme.of(context).textTheme.headlineMedium),
        const SizedBox(height: BrandTokens.spaceMedium),
        for (final tool in _tools)
          Card(
            child: ListTile(
              title: Text(tool.$1),
              subtitle: Text(tool.$3),
              trailing: const Icon(Icons.chevron_right),
              onTap: () => Navigator.of(context).pushNamed(tool.$2),
            ),
          ),
      ],
    );
  }
}
