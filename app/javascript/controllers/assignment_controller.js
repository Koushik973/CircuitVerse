/* eslint-disable class-methods-use-this */
import { Controller } from '@hotwired/stimulus';

var featureRestrictionMetadata = {
    Simulator: [
        'Combinational Analysis Tool',
        'Verilog tools',
    ],
    Project: [
        'Copy / Paste',
        'Allow Collaborators',
    ],
};

function featureRestrictionsMap(restrictions) {
    var map = {};
    for (var i = 0; i < restrictions.length; i++) {
        map[restrictions[i]] = true;
    }
    return map;
}

function htmlRowFeatureName(name) {
    return '<h6 class="circuit-element-category"> '.concat(name, ' </h6>');
}

function htmlInlineFeatureCheckbox(elementName, checked) {
    return '\n <div class="form-check form-check-inline"> \n <label class="form-check-label primary-checkpoint-container" id = "label-'
        .concat(elementName, '" for="checkbox-')
        .concat(elementName, '">')
        .concat('<input class="form-check-input feature-restriction" type="checkbox" id="checkbox-')
        .concat(elementName, '" value="')
        .concat(elementName, '" ')
        .concat(checked)
        .concat('>\n')
        .concat('<div class="primary-checkpoint"></div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')
        .concat(elementName, '</label>\n</div>');
}

function generateFeatureRow(name, elements, restrictionMap) {
    var html = htmlRowFeatureName(name);
    for (var i = 0; i < elements.length; i++) {
        var element = elements[i];
        var checked = restrictionMap[element] ? 'checked' : '';
        html += htmlInlineFeatureCheckbox(element, checked);
    }
    return html;
}

function loadFeatureHtml(featureHierarchy, restrictionMap) {
    $('.restricted-feature-list').empty();
    for (var i = 0; i < Object.entries(featureHierarchy).length; i++) {
        var category = Object.entries(featureHierarchy)[i];
        var html = generateFeatureRow(category[0], category[1], restrictionMap);
        $('.restricted-feature-list').append(html);
    }
}

function loadFeatureRestrictions(savedRestrictions) {
    var featureRestrictionMap = featureRestrictionsMap(savedRestrictions);
    loadFeatureHtml(featureRestrictionMetadata, featureRestrictionMap);
}

export default class extends Controller {
    handleFeatureMainCheckbox() {
        var isChecked = document.getElementById('restrict-feature').checked;
        document.querySelector('.restricted-feature-list').style.display = isChecked ? 'block' : 'none';
    }

    connect() {
        var rawRestrictions = this.element.dataset.featureRestrictions || '';
        var savedRestrictions = [];
        if (rawRestrictions) {
            var parts = rawRestrictions.split(',');
            for (var i = 0; i < parts.length; i++) {
                var item = parts[i].trim();
                if (item) {
                    savedRestrictions.push(item);
                }
            }
        }

        loadFeatureRestrictions(savedRestrictions);

        var hasRestrictions = savedRestrictions.length > 0;
        document.getElementById('restrict-feature').checked = hasRestrictions;
        document.querySelector('.restricted-feature-list').style.display = hasRestrictions ? 'block' : 'none';
    }
}
